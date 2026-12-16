// LocalStorage Persistence, Cloud Hydration, XP/Rank Gamification & JSON Import/Export

const STORAGE_KEY = 'iotech_python_academy_v1';

const RANKS = [
  { minXp: 0, title: 'Code Cadet' },
  { minXp: 250, title: 'Syntax Scout' },
  { minXp: 650, title: 'Loop Ninja' },
  { minXp: 1200, title: 'Function Wizard' },
  { minXp: 1900, title: 'Bug Buster' },
  { minXp: 2600, title: 'Python Master' },
];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function defaultState() {
  return {
    version: 2,
    currentLessonId: 1,
    currentStep: 0,
    teacherMode: false,
    authUser: null, // { id, student_name, login_code, role }
    guestDismissed: false,
    xp: 0,
    streakDays: 1,
    lastVisitDate: todayStr(),
    completedLessons: [],
    lessonProgress: {}, // { [lessonId]: { exploreDone, practiceDone, quizDone, attempts, xpEarned } }
    savedCode: {}, // { [`${lessonId}_${mode}`]: code }
  };
}

export class ProgressStore {
  constructor() {
    this.state = this._load();
    this._updateStreak();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      console.warn('Could not save progress to localStorage:', err);
    }
  }

  _updateStreak() {
    const today = todayStr();
    const last = this.state.lastVisitDate;
    if (!last) {
      this.state.lastVisitDate = today;
      this.state.streakDays = 1;
      this.save();
      return;
    }
    if (last === today) return;

    const prevDate = new Date(last + 'T00:00:00Z');
    const currDate = new Date(today + 'T00:00:00Z');
    const diffDays = Math.round((currDate - prevDate) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      this.state.streakDays = (this.state.streakDays || 1) + 1;
    } else if (diffDays > 1) {
      this.state.streakDays = 1;
    }
    this.state.lastVisitDate = today;
    this.save();
  }

  /* ==================== AUTH & CLOUD HYDRATION ==================== */
  setAuthUser(user) {
    this.state.authUser = user ? { ...user } : null;
    if (user) {
      this.state.guestDismissed = true;
      if (user.role === 'teacher') {
        this.state.teacherMode = true;
      } else {
        this.state.teacherMode = false;
      }
    }
    this.save();
  }

  clearAuthUser() {
    const wasTeacher = this.state.authUser?.role === 'teacher';
    this.state.authUser = null;
    if (wasTeacher) {
      this.state.teacherMode = false;
    }
    this.save();
  }

  dismissGuestWelcome() {
    this.state.guestDismissed = true;
    this.save();
  }

  /**
   * Hydrate progress, XP, and saved editor code from Supabase student_progress rows.
   * Replaces student-specific progress cleanly so switching students on a shared lab computer
   * never leaks another student's completed lessons or code!
   */
  hydrateFromCloud(rows = []) {
    const completedLessons = [];
    const lessonProgress = {};
    const savedCode = {};
    let totalXp = 0;
    let highestLessonId = 1;

    for (const row of rows) {
      const lid = Number(row.lesson_id);
      if (!lid) continue;
      const isDone = Boolean(row.completed);
      const rowXp = Number(row.xp_earned || 0);
      totalXp += rowXp;

      if (isDone && !completedLessons.includes(lid)) {
        completedLessons.push(lid);
      }

      lessonProgress[lid] = {
        exploreDone: isDone || rowXp >= 15,
        practiceDone: isDone || rowXp >= 55,
        quizDone: isDone,
        attempts: Math.max(0, Number(row.attempts || 0)),
        xpEarned: rowXp,
        timeSpentSec: Math.max(0, Number(row.time_spent_sec || 0)),
        lastError: isDone ? null : (row.last_error || null),
        currentStep: row.current_step || (isDone ? 'quiz' : 'learn'),
        hintsUsed: Math.max(0, Number(row.hints_used || 0)),
      };

      if (typeof row.saved_code === 'string' && row.saved_code.trim().length > 0) {
        savedCode[`${lid}_practice`] = row.saved_code;
      }

      if (lid > highestLessonId) {
        highestLessonId = lid;
      }
    }

    completedLessons.sort((a, b) => a - b);

    // Jump student to their next uncompleted lesson (up to 30)
    let nextLesson = 1;
    for (let i = 1; i <= 30; i++) {
      if (!completedLessons.includes(i)) {
        nextLesson = i;
        break;
      }
      nextLesson = 30;
    }

    this.state.completedLessons = completedLessons;
    this.state.lessonProgress = lessonProgress;
    this.state.savedCode = savedCode;
    this.state.xp = totalXp;
    this.state.currentLessonId = nextLesson;
    this.state.currentStep = 0;
    this.save();
  }

  getLessonXp(lessonId) {
    const prog = this.getLessonProg(lessonId);
    let computed = 0;
    if (prog.exploreDone) computed += 15;
    if (prog.practiceDone) computed += 40;
    if (prog.quizDone) computed += 30;
    if (this.isLessonCompleted(lessonId)) computed += 25;
    return Math.max(computed, Number(prog.xpEarned || 0));
  }

  /* ==================== GAMIFICATION & PROGRESS ==================== */
  getRank() {
    let rank = RANKS[0].title;
    for (const r of RANKS) {
      if (this.state.xp >= r.minXp) rank = r.title;
    }
    return rank;
  }

  getLessonProg(lessonId) {
    if (!this.state.lessonProgress[lessonId]) {
      this.state.lessonProgress[lessonId] = {
        exploreDone: false,
        practiceDone: false,
        quizDone: false,
        attempts: 0,
        xpEarned: 0,
        timeSpentSec: 0,
        lastError: null,
        currentStep: 'learn',
        hintsUsed: 0,
      };
    } else {
      const p = this.state.lessonProgress[lessonId];
      if (typeof p.timeSpentSec !== 'number') p.timeSpentSec = 0;
      if (typeof p.attempts !== 'number') p.attempts = 0;
      if (typeof p.hintsUsed !== 'number') p.hintsUsed = 0;
      if (!('lastError' in p)) p.lastError = null;
      if (!p.currentStep) p.currentStep = 'learn';
    }
    return this.state.lessonProgress[lessonId];
  }

  addLessonTime(lessonId, deltaSec, persistNow = true) {
    if (!lessonId || deltaSec <= 0) return;
    const prog = this.getLessonProg(lessonId);
    prog.timeSpentSec = (prog.timeSpentSec || 0) + deltaSec;
    if (persistNow) this.save();
  }

  setLessonStep(lessonId, stepName) {
    if (!lessonId || !stepName) return;
    const prog = this.getLessonProg(lessonId);
    if (prog.currentStep !== stepName) {
      prog.currentStep = stepName;
      this.save();
    }
  }

  incrementHintsUsed(lessonId) {
    if (!lessonId) return;
    const prog = this.getLessonProg(lessonId);
    prog.hintsUsed = (prog.hintsUsed || 0) + 1;
    this.save();
  }

  recordPracticeRun(lessonId, errorSummary = null) {
    const prog = this.getLessonProg(lessonId);
    prog.attempts = (prog.attempts || 0) + 1;
    if (errorSummary) {
      prog.lastError = errorSummary;
    }
    this.save();
  }

  isLessonCompleted(lessonId) {
    return this.state.completedLessons.includes(lessonId);
  }

  isLessonUnlocked(lessonId) {
    if (this.state.teacherMode || this.state.authUser?.role === 'teacher') return true;
    if (lessonId === 1) return true;
    return this.isLessonCompleted(lessonId - 1) || this.isLessonCompleted(lessonId);
  }

  markExploreDone(lessonId) {
    const prog = this.getLessonProg(lessonId);
    let gainedXp = 0;
    if (!prog.exploreDone) {
      prog.exploreDone = true;
      gainedXp = 15;
      prog.xpEarned = this.getLessonXp(lessonId);
      this.state.xp += gainedXp;
      this.save();
    }
    return gainedXp;
  }

  recordPracticeAttempt(lessonId, passed, errorSummary = null) {
    const prog = this.getLessonProg(lessonId);
    prog.attempts = (prog.attempts || 0) + 1;
    let gainedXp = 0;
    if (passed) {
      prog.lastError = null;
      if (!prog.practiceDone) {
        prog.practiceDone = true;
        gainedXp = 40;
        prog.xpEarned = this.getLessonXp(lessonId);
        this.state.xp += gainedXp;
      }
    } else if (errorSummary) {
      prog.lastError = errorSummary;
    }
    this.save();
    return gainedXp;
  }

  markQuizAndLessonComplete(lessonId) {
    const prog = this.getLessonProg(lessonId);
    let gainedXp = 0;
    if (!prog.quizDone) {
      prog.quizDone = true;
      gainedXp += 30;
    }
    let newlyCompleted = false;
    if (!this.state.completedLessons.includes(lessonId)) {
      this.state.completedLessons.push(lessonId);
      gainedXp += 25;
      newlyCompleted = true;
    }
    prog.lastError = null;
    prog.xpEarned = this.getLessonXp(lessonId);
    this.state.xp += gainedXp;
    this.save();
    return { gainedXp, newlyCompleted };
  }

  getSavedCode(lessonId, mode) {
    return this.state.savedCode[`${lessonId}_${mode}`] ?? null;
  }

  setSavedCode(lessonId, mode, code) {
    this.state.savedCode[`${lessonId}_${mode}`] = code;
    this.save();
  }

  clearSavedCode(lessonId, mode) {
    delete this.state.savedCode[`${lessonId}_${mode}`];
    this.save();
  }

  exportJSON() {
    return JSON.stringify(
      {
        app: 'io Tech Center Python Academy',
        exportedAt: new Date().toISOString(),
        data: this.state,
      },
      null,
      2
    );
  }

  importJSON(rawText) {
    const parsed = JSON.parse(rawText);
    const data = parsed?.data || parsed;
    if (!data || !Array.isArray(data.completedLessons)) {
      throw new Error('Invalid progress JSON file.');
    }
    this.state = { ...defaultState(), ...data };
    this.save();
  }

  resetAll() {
    const authUser = this.state.authUser;
    this.state = defaultState();
    this.state.authUser = authUser;
    this.state.guestDismissed = true;
    if (authUser?.role === 'teacher') {
      this.state.teacherMode = true;
    }
    this.save();
  }
}
