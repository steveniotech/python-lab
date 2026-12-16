// LocalStorage Persistence, XP/Rank Gamification & JSON Import/Export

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
    version: 1,
    currentLessonId: 1,
    currentStep: 0,
    teacherMode: false,
    xp: 0,
    streakDays: 1,
    lastVisitDate: todayStr(),
    completedLessons: [],
    lessonProgress: {}, // { [lessonId]: { exploreDone, practiceDone, quizDone, attempts } }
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
      };
    }
    return this.state.lessonProgress[lessonId];
  }

  isLessonCompleted(lessonId) {
    return this.state.completedLessons.includes(lessonId);
  }

  isLessonUnlocked(lessonId) {
    if (this.state.teacherMode) return true;
    if (lessonId === 1) return true;
    return this.isLessonCompleted(lessonId - 1) || this.isLessonCompleted(lessonId);
  }

  markExploreDone(lessonId) {
    const prog = this.getLessonProg(lessonId);
    let gainedXp = 0;
    if (!prog.exploreDone) {
      prog.exploreDone = true;
      gainedXp = 15;
      this.state.xp += gainedXp;
      this.save();
    }
    return gainedXp;
  }

  recordPracticeAttempt(lessonId, passed) {
    const prog = this.getLessonProg(lessonId);
    prog.attempts = (prog.attempts || 0) + 1;
    let gainedXp = 0;
    if (passed && !prog.practiceDone) {
      prog.practiceDone = true;
      gainedXp = 40;
      this.state.xp += gainedXp;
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
        app: 'iO Tech Center Python Academy',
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
    this.state = defaultState();
    this.save();
  }
}
