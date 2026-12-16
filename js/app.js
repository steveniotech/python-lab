// io Tech Center — Python Explorer Academy Main Application Controller
import { STAGES, LESSONS, getLessonById, getStageById } from '../data/curriculum.js';
import { PyodideRunner } from './pyodide-runner.js';
import { TurtleCanvasRenderer } from './turtle-shim.js';
import { TkinterPreviewRenderer } from './tkinter-preview.js';
import { CodeEditor } from './editor.js';
import { ProgressStore } from './storage.js';
import {
  lookupUserByLoginCode,
  fetchStudentProgress,
  upsertLessonProgress,
} from './supabase-client.js';
import { TeacherDashboardModal } from './teacher-dashboard.js';

const STAGE_COLORS = {
  1: '#3b82f6',
  2: '#8b5cf6',
  3: '#0ea5a4',
  4: '#f59e0b',
  5: '#ec4899',
};

const STEP_NAMES = ['learn', 'explore', 'practice', 'quiz'];
const IDLE_TIMEOUT_MS = 2 * 60 * 1000; // Pause active timer after 2 minutes of inactivity

class PythonAcademyApp {
  constructor() {
    this.store = new ProgressStore();
    this.runner = new PyodideRunner();
    this.editor = null;
    this.turtleRenderer = null;
    this.tkRenderer = null;
    this.teacherDashboard = null;
    this._syncTimers = new Map();
    this._lastActivityAt = Date.now();
    this._unsavedActiveSeconds = 0;
    this._activeTimerId = null;

    this.currentLesson = null;
    this.currentStep = 0; // 0: Learn, 1: Explore, 2: Practice, 3: Quiz
    this.currentEditorMode = 'explore'; // 'explore' or 'practice'
    this.quizSelections = {}; // { [qIndex]: optionIndex }
    this.quizSubmitted = false;
    this.collapsedStages = new Set();

    // Sorting visualizer state (Lesson 30)
    this.sortData = [42, 18, 85, 31, 67, 24, 93, 55];
    this.sortAnimating = false;
    this.sortCancelToken = 0;

    this._cacheDom();
    this._bindEvents();
    this._initComponents();
  }

  _cacheDom() {
    this.dom = {
      sidebar: document.getElementById('sidebar'),
      sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
      curriculumNav: document.getElementById('curriculumNav'),
      overallProgressLabel: document.getElementById('overallProgressLabel'),
      overallProgressFill: document.getElementById('overallProgressFill'),
      xpDisplay: document.getElementById('xpDisplay'),
      streakDisplay: document.getElementById('streakDisplay'),
      rankDisplay: document.getElementById('rankDisplay'),
      teacherModeToggle: document.getElementById('teacherModeToggle'),
      openTeacherDashboardBtn: document.getElementById('openTeacherDashboardBtn'),
      studentLoginBtn: document.getElementById('studentLoginBtn'),
      accountMenuWrap: document.getElementById('accountMenuWrap'),
      accountMenuBtn: document.getElementById('accountMenuBtn'),
      accountDropdown: document.getElementById('accountDropdown'),
      dropdownUserName: document.getElementById('dropdownUserName'),
      dropdownUserCode: document.getElementById('dropdownUserCode'),
      authUserLabel: document.getElementById('authUserLabel'),
      cloudSyncBadge: document.getElementById('cloudSyncBadge'),
      cloudSyncText: document.getElementById('cloudSyncText'),
      logoutBtn: document.getElementById('logoutBtn'),
      logoutDivider: document.getElementById('logoutDivider'),
      focusModeBtn: document.getElementById('focusModeBtn'),
      restoreHeaderBtn: document.getElementById('restoreHeaderBtn'),
      loginModal: document.getElementById('loginModal'),
      closeLoginModalBtn: document.getElementById('closeLoginModalBtn'),
      loginForm: document.getElementById('loginForm'),
      loginCodeInput: document.getElementById('loginCodeInput'),
      loginSubmitBtn: document.getElementById('loginSubmitBtn'),
      loginErrorMsg: document.getElementById('loginErrorMsg'),
      continueGuestBtn: document.getElementById('continueGuestBtn'),
      exportProgressBtn: document.getElementById('exportProgressBtn'),
      importProgressBtn: document.getElementById('importProgressBtn'),
      importFileInput: document.getElementById('importFileInput'),
      resetProgressBtn: document.getElementById('resetProgressBtn'),

      lessonPane: document.getElementById('lessonPane'),
      splitResizer: document.getElementById('splitResizer'),
      lessonStageBadge: document.getElementById('lessonStageBadge'),
      lessonTypeBadge: document.getElementById('lessonTypeBadge'),
      lessonLabBadge: document.getElementById('lessonLabBadge'),
      lessonTitle: document.getElementById('lessonTitle'),
      lessonTagline: document.getElementById('lessonTagline'),
      lessonStepper: document.getElementById('lessonStepper'),
      stepContent: document.getElementById('stepContent'),
      prevStepBtn: document.getElementById('prevStepBtn'),
      nextStepBtn: document.getElementById('nextStepBtn'),
      nextLessonBtn: document.getElementById('nextLessonBtn'),

      pyodideStatus: document.getElementById('pyodideStatus'),
      copyCodeBtn: document.getElementById('copyCodeBtn'),
      resetCodeBtn: document.getElementById('resetCodeBtn'),
      stopCodeBtn: document.getElementById('stopCodeBtn'),
      runCodeBtn: document.getElementById('runCodeBtn'),
      checkChallengeBtn: document.getElementById('checkChallengeBtn'),
      codeEditorTextarea: document.getElementById('codeEditorTextarea'),

      visualStage: document.getElementById('visualStage'),
      visualStageTitle: document.getElementById('visualStageTitle'),
      clearVisualBtn: document.getElementById('clearVisualBtn'),
      toggleVisualBtn: document.getElementById('toggleVisualBtn'),
      turtleContainer: document.getElementById('turtleContainer'),
      turtleCanvas: document.getElementById('turtleCanvas'),
      tkinterContainer: document.getElementById('tkinterContainer'),
      tkWindowTitle: document.getElementById('tkWindowTitle'),
      tkWindowBody: document.getElementById('tkWindowBody'),
      sortingContainer: document.getElementById('sortingContainer'),
      sortBars: document.getElementById('sortBars'),
      sortStatus: document.getElementById('sortStatus'),
      sortBubbleBtn: document.getElementById('sortBubbleBtn'),
      sortSelectionBtn: document.getElementById('sortSelectionBtn'),
      sortShuffleBtn: document.getElementById('sortShuffleBtn'),

      terminalOutput: document.getElementById('terminalOutput'),
      virtualFilesBadge: document.getElementById('virtualFilesBadge'),
      clearTerminalBtn: document.getElementById('clearTerminalBtn'),
      terminalInputForm: document.getElementById('terminalInputForm'),
      terminalInputPrompt: document.getElementById('terminalInputPrompt'),
      terminalInputField: document.getElementById('terminalInputField'),
      checkResultBanner: document.getElementById('checkResultBanner'),

      toastContainer: document.getElementById('toastContainer'),
      confettiCanvas: document.getElementById('confettiCanvas'),
    };
  }

  _initComponents() {
    this.editor = new CodeEditor(this.dom.codeEditorTextarea, {
      onChange: (code) => {
        this._markActivity();
        if (this.currentLesson) {
          this.store.setSavedCode(this.currentLesson.id, this.currentEditorMode, code);
          this.scheduleCloudSync(this.currentLesson.id, { immediate: false });
        }
      },
      onRunShortcut: () => this.handleRunCode(),
    });

    this.teacherDashboard = new TeacherDashboardModal({
      onLoadCodeIntoIDE: (lessonId, codeText, studentName) => {
        this.loadLesson(lessonId, 2);
        this.editor.setValue(codeText);
        this.clearTerminal();
        this.appendTerminal(
          `👩‍🏫 Loaded ${studentName}'s saved code for Lesson ${lessonId}.\nClick "▶ Run Code" or "✅ Check Code" to inspect it live!\n`,
          'sys'
        );
        this.showToast(`Loaded ${studentName}'s Lesson ${lessonId} code into editor.`, 'info');
      },
      onToast: (msg, type) => this.showToast(msg, type),
    });

    // Wait a tick for deferred CodeMirror script if needed
    const initEd = async () => {
      this.editor.init();
      const startId = this.store.state.currentLessonId || 1;
      const startStep = this.store.state.currentStep || 0;
      this.dom.teacherModeToggle.checked = Boolean(this.store.state.teacherMode);
      this.renderAuthUI();
      this.renderHeaderStats();
      this.renderSidebar();
      this.loadLesson(startId, startStep);

      // Re-hydrate cloud progress automatically if returning student is signed in
      const auth = this.store.state.authUser;
      if (auth?.role === 'student') {
        await this._hydrateSignedInStudent(auth, { silent: true });
      } else if (!auth && !this.store.state.guestDismissed) {
        this.openLoginModal();
      }
    };

    if (document.readyState === 'complete') {
      initEd();
    } else {
      window.addEventListener('load', initEd, { once: true });
    }

    this.turtleRenderer = new TurtleCanvasRenderer(this.dom.turtleCanvas);
    this.tkRenderer = new TkinterPreviewRenderer(this.dom.tkWindowTitle, this.dom.tkWindowBody);

    // Boot Pyodide in background immediately
    this.runner.init((state, text) => {
      this.dom.pyodideStatus.className = `engine-status ${state}`;
      this.dom.pyodideStatus.innerHTML = `<span class="status-dot"></span> ${this._escapeHtml(text)}`;
    }).catch((err) => {
      this.appendTerminal(`⚠️ ${err.message}\n`, 'err');
    });

    this._startActiveTimer();
  }

  _bindEvents() {
    this.dom.sidebarToggleBtn.addEventListener('click', () => {
      this.dom.sidebar.classList.toggle('collapsed');
      setTimeout(() => this.editor?.refresh(), 260);
    });

    this.dom.teacherModeToggle.addEventListener('change', (e) => {
      this.store.state.teacherMode = e.target.checked;
      this.store.save();
      this.renderSidebar();
      if (this.currentStep === 2) {
        this.renderCurrentStep();
      }
      this.showToast(
        e.target.checked
          ? 'Teacher / Demo Mode ON: All 30 lessons & solutions unlocked!'
          : 'Teacher Mode OFF: Sequential progression active.',
        'info'
      );
    });

    // Account Dropdown Menu (click toggle, click-outside close, Escape close)
    this.dom.accountMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleAccountDropdown();
    });
    document.addEventListener('click', (e) => {
      if (this.dom.accountMenuWrap && !this.dom.accountMenuWrap.contains(e.target)) {
        this.closeAccountDropdown();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAccountDropdown();
      }
    });

    // Manual Focus Mode Toggle (No hover auto-hide)
    this.dom.focusModeBtn.addEventListener('click', () => this.setFocusMode(true));
    this.dom.restoreHeaderBtn.addEventListener('click', () => this.setFocusMode(false));

    // Student / Teacher Login & Dashboard Controls
    this.dom.studentLoginBtn.addEventListener('click', () => {
      this.closeAccountDropdown();
      this.openLoginModal();
    });
    this.dom.closeLoginModalBtn.addEventListener('click', () => this.closeLoginModal(true));
    this.dom.continueGuestBtn.addEventListener('click', () => {
      this.store.dismissGuestWelcome();
      this.closeLoginModal(false);
      this.showToast('Continuing as Guest (progress saved locally in this browser).', 'info');
    });
    this.dom.loginModal.addEventListener('click', (e) => {
      if (e.target === this.dom.loginModal) this.closeLoginModal(true);
    });
    this.dom.loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleLoginSubmit();
    });
    this.dom.logoutBtn.addEventListener('click', () => {
      this.closeAccountDropdown();
      this.handleLogout();
    });
    this.dom.openTeacherDashboardBtn.addEventListener('click', () => {
      this.closeAccountDropdown();
      this.teacherDashboard?.open();
    });

    // Export / Import / Reset
    this.dom.exportProgressBtn.addEventListener('click', () => {
      this.closeAccountDropdown();
      const json = this.store.exportJSON();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `iotech-python-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.showToast('Progress exported to JSON!', 'success');
    });

    this.dom.importProgressBtn.addEventListener('click', () => {
      this.closeAccountDropdown();
      this.dom.importFileInput.click();
    });

    this.dom.importFileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        this.store.importJSON(text);
        this.dom.teacherModeToggle.checked = Boolean(this.store.state.teacherMode);
        this.renderHeaderStats();
        this.renderSidebar();
        this.loadLesson(this.store.state.currentLessonId || 1, 0);
        this.showToast('Progress imported successfully!', 'success');
      } catch (err) {
        this.showToast(`Import failed: ${err.message}`, 'warning');
      } finally {
        e.target.value = '';
      }
    });

    this.dom.resetProgressBtn.addEventListener('click', () => {
      if (confirm('Reset all completed lessons, XP, and saved code?')) {
        this.store.resetAll();
        this.dom.teacherModeToggle.checked = false;
        this.renderHeaderStats();
        this.renderSidebar();
        this.loadLesson(1, 0);
        this.showToast('All progress has been reset.', 'warning');
      }
    });

    // Stepper Tabs
    this.dom.lessonStepper.querySelectorAll('.step-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stepIdx = Number(btn.dataset.step);
        this.goToStep(stepIdx);
      });
    });

    this.dom.prevStepBtn.addEventListener('click', () => {
      if (this.currentStep > 0) this.goToStep(this.currentStep - 1);
    });

    this.dom.nextStepBtn.addEventListener('click', () => {
      if (this.currentStep < 3) this.goToStep(this.currentStep + 1);
    });

    this.dom.nextLessonBtn.addEventListener('click', () => {
      const nextId = this.currentLesson.id + 1;
      if (nextId <= LESSONS.length) {
        this.loadLesson(nextId, 0);
      }
    });

    // IDE Toolbar
    this.dom.runCodeBtn.addEventListener('click', () => this.handleRunCode());
    this.dom.stopCodeBtn.addEventListener('click', () => {
      this.runner.stop();
      this._hideInlineInput();
      this.showToast('Execution stopped.', 'warning');
    });
    this.dom.checkChallengeBtn.addEventListener('click', () => this.handleCheckChallenge());
    this.dom.resetCodeBtn.addEventListener('click', () => {
      if (!this.currentLesson) return;
      const starter =
        this.currentEditorMode === 'practice'
          ? this.currentLesson.practice.starterCode
          : this.currentLesson.explore.starterCode;
      this.store.clearSavedCode(this.currentLesson.id, this.currentEditorMode);
      this.editor.setValue(starter);
      this.hideCheckBanner();
      this.showToast('Starter code restored.', 'info');
    });
    this.dom.copyCodeBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(this.editor.getValue());
        this.showToast('Code copied to clipboard! Paste into VSCode anytime.', 'success');
      } catch {
        this.showToast('Copy failed — select and press Ctrl/Cmd+C.', 'warning');
      }
    });

    this.dom.clearTerminalBtn.addEventListener('click', () => {
      this.clearTerminal();
      this.hideCheckBanner();
    });

    this.dom.clearVisualBtn.addEventListener('click', () => {
      this.turtleRenderer?.reset();
      this.tkRenderer?.reset();
    });

    this.dom.toggleVisualBtn.addEventListener('click', () => {
      const panels = [this.dom.turtleContainer, this.dom.tkinterContainer, this.dom.sortingContainer];
      const isHidden = this.dom.toggleVisualBtn.textContent === 'Show';
      panels.forEach((p) => {
        if (p.dataset.active === 'true') {
          p.classList.toggle('hidden', !isHidden);
        }
      });
      this.dom.toggleVisualBtn.textContent = isHidden ? 'Hide' : 'Show';
      setTimeout(() => this.editor?.refresh(), 30);
    });

    // Sorting Visualizer buttons (Lesson 30)
    this.dom.sortShuffleBtn.addEventListener('click', () => {
      this.sortCancelToken++;
      this.sortAnimating = false;
      this.sortData = Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 15);
      this._renderSortBars();
      this.dom.sortStatus.textContent = 'Shuffled! Pick Bubble Sort or Selection Sort.';
    });
    this.dom.sortBubbleBtn.addEventListener('click', () => this._animateBubbleSort());
    this.dom.sortSelectionBtn.addEventListener('click', () => this._animateSelectionSort());

    // Resizable Split Handle
    let isDragging = false;
    this.dom.splitResizer.addEventListener('mousedown', () => {
      isDragging = true;
      this.dom.splitResizer.classList.add('dragging');
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const wsRect = document.getElementById('workspace').getBoundingClientRect();
      const pct = ((e.clientX - wsRect.left) / wsRect.width) * 100;
      if (pct >= 28 && pct <= 68) {
        this.dom.lessonPane.style.width = `${pct}%`;
        this.editor?.refresh();
      }
    });
    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        this.dom.splitResizer.classList.remove('dragging');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      }
    });
  }

  /* ==================== SIDEBAR & HEADER ==================== */
  renderHeaderStats() {
    const completedCount = this.store.state.completedLessons.length;
    const pct = Math.round((completedCount / LESSONS.length) * 100);
    this.dom.overallProgressLabel.textContent = `${completedCount}/${LESSONS.length}`;
    this.dom.overallProgressFill.style.width = `${pct}%`;
    this.dom.xpDisplay.textContent = `${this.store.state.xp} XP`;
    const days = this.store.state.streakDays || 1;
    this.dom.streakDisplay.textContent = `${days}d`;
    this.dom.rankDisplay.textContent = this.store.getRank();
  }

  toggleAccountDropdown() {
    const isHidden = this.dom.accountDropdown.classList.contains('hidden');
    this.dom.accountDropdown.classList.toggle('hidden', !isHidden);
    this.dom.accountMenuBtn.setAttribute('aria-expanded', String(isHidden));
  }

  closeAccountDropdown() {
    if (!this.dom.accountDropdown) return;
    this.dom.accountDropdown.classList.add('hidden');
    this.dom.accountMenuBtn?.setAttribute('aria-expanded', 'false');
  }

  setFocusMode(enabled) {
    this.closeAccountDropdown();
    document.body.classList.toggle('focus-mode', Boolean(enabled));
    this.dom.restoreHeaderBtn.classList.toggle('hidden', !enabled);
    setTimeout(() => this.editor?.refresh(), 220);
  }

  renderSidebar() {
    this.dom.curriculumNav.innerHTML = '';
    for (const stage of STAGES) {
      const stageLessons = LESSONS.filter((l) => l.stage === stage.id);
      const doneInStage = stageLessons.filter((l) => this.store.isLessonCompleted(l.id)).length;
      const group = document.createElement('div');
      group.className = `stage-group${this.collapsedStages.has(stage.id) ? ' collapsed' : ''}`;

      const headerBtn = document.createElement('button');
      headerBtn.className = 'stage-header-btn';
      headerBtn.innerHTML = `
        <div class="stage-header-info">
          <span class="stage-num-label" style="color:${STAGE_COLORS[stage.id]}">Stage ${stage.id}</span>
          <span class="stage-name-label">${this._escapeHtml(stage.shortTitle)}</span>
        </div>
        <span class="stage-count-badge">${doneInStage}/${stageLessons.length}</span>
      `;
      headerBtn.addEventListener('click', () => {
        if (this.collapsedStages.has(stage.id)) {
          this.collapsedStages.delete(stage.id);
        } else {
          this.collapsedStages.add(stage.id);
        }
        group.classList.toggle('collapsed');
      });

      const listEl = document.createElement('div');
      listEl.className = 'stage-lessons-list';

      for (const lesson of stageLessons) {
        const unlocked = this.store.isLessonUnlocked(lesson.id);
        const completed = this.store.isLessonCompleted(lesson.id);
        const isActive = this.currentLesson?.id === lesson.id;

        const itemBtn = document.createElement('button');
        itemBtn.className = `lesson-nav-item${isActive ? ' active' : ''}${!unlocked ? ' locked' : ''}`;
        const statusIcon = completed ? '✅' : unlocked ? (isActive ? '▶' : '○') : '🔒';
        itemBtn.innerHTML = `
          <span class="lesson-nav-status">${statusIcon}</span>
          <span class="lesson-nav-title">${lesson.id}. ${this._escapeHtml(lesson.shortTitle || lesson.title)}</span>
          ${lesson.isProject ? '<span class="lesson-nav-project-tag">🏆</span>' : ''}
        `;

        itemBtn.addEventListener('click', () => {
          if (!unlocked) {
            this.showToast('Complete the previous lesson first (or enable Teacher Mode)!', 'warning');
            return;
          }
          this.loadLesson(lesson.id, 0);
        });

        listEl.appendChild(itemBtn);
      }

      group.appendChild(headerBtn);
      group.appendChild(listEl);
      this.dom.curriculumNav.appendChild(group);
    }
  }

  /* ==================== LESSON LOADING & STEPS ==================== */
  loadLesson(lessonId, stepIndex = 0) {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;
    if (this.currentLesson && this.currentLesson.id !== lesson.id && this._unsavedActiveSeconds > 0) {
      this._flushActiveTime(this.currentLesson.id);
    }
    this.currentLesson = lesson;
    this._unsavedActiveSeconds = 0;
    this.quizSelections = {};
    this.quizSubmitted = false;

    // Ensure the stage containing this lesson is expanded
    this.collapsedStages.delete(lesson.stage);

    this.store.state.currentLessonId = lesson.id;
    this.store.state.currentStep = stepIndex;
    this.store.save();

    const stage = getStageById(lesson.stage);
    this.dom.lessonStageBadge.textContent = `Stage ${stage.id}: ${stage.shortTitle}`;
    this.dom.lessonStageBadge.style.background = `${STAGE_COLORS[stage.id]}1f`;
    this.dom.lessonStageBadge.style.color = STAGE_COLORS[stage.id];

    this.dom.lessonTypeBadge.classList.toggle('hidden', !lesson.isProject);
    this.dom.lessonLabBadge.classList.toggle('hidden', !lesson.labBadge);
    if (lesson.labBadge) {
      this.dom.lessonLabBadge.textContent = lesson.labBadge;
    }

    this.dom.lessonTitle.textContent = `Lesson ${lesson.id}: ${lesson.title}`;
    this.dom.lessonTagline.textContent = lesson.tagline;

    this._configureVisualStage(lesson.visualMode || null);
    this.clearTerminal();
    this.appendTerminal(`🐍 Loaded Lesson ${lesson.id}: ${lesson.title}\nClick "▶ Run Code" or press Ctrl/Cmd+Enter to run your Python!\n`, 'sys');
    this.hideCheckBanner();

    this.goToStep(stepIndex);
    this.renderSidebar();
  }

  _configureVisualStage(mode) {
    this.dom.turtleContainer.classList.add('hidden');
    this.dom.turtleContainer.dataset.active = 'false';
    this.dom.tkinterContainer.classList.add('hidden');
    this.dom.tkinterContainer.dataset.active = 'false';
    this.dom.sortingContainer.classList.add('hidden');
    this.dom.sortingContainer.dataset.active = 'false';
    this.dom.toggleVisualBtn.textContent = 'Hide';

    if (!mode) {
      this.dom.visualStage.classList.add('hidden');
      return;
    }

    this.dom.visualStage.classList.remove('hidden');
    if (mode === 'turtle') {
      this.dom.visualStageTitle.textContent = '🐢 Turtle Graphics Live Canvas';
      this.dom.turtleContainer.classList.remove('hidden');
      this.dom.turtleContainer.dataset.active = 'true';
      this.turtleRenderer.reset();
    } else if (mode === 'tkinter') {
      this.dom.visualStageTitle.textContent = '🪟 Tkinter Desktop GUI Live Simulator (+ Copy for VSCode)';
      this.dom.tkinterContainer.classList.remove('hidden');
      this.dom.tkinterContainer.dataset.active = 'true';
      this.tkRenderer.reset();
    } else if (mode === 'sorting') {
      this.dom.visualStageTitle.textContent = '📊 Interactive Sorting Visualizer Lab';
      this.dom.sortingContainer.classList.remove('hidden');
      this.dom.sortingContainer.dataset.active = 'true';
      this._renderSortBars();
    }
    setTimeout(() => this.editor?.refresh(), 40);
  }

  goToStep(stepIndex) {
    this.currentStep = Math.max(0, Math.min(3, stepIndex));
    this.store.state.currentStep = this.currentStep;
    const stepName = STEP_NAMES[this.currentStep] || 'learn';
    if (this.currentLesson) {
      this.store.setLessonStep(this.currentLesson.id, stepName);
    }
    this.store.save();

    // Switch editor code cleanly between Explore (steps 0-1) and Practice (steps 2-3)
    const targetMode = this.currentStep >= 2 ? 'practice' : 'explore';
    this.currentEditorMode = targetMode;
    const saved = this.store.getSavedCode(this.currentLesson.id, targetMode);
    const starter =
      targetMode === 'practice'
        ? this.currentLesson.practice.starterCode
        : this.currentLesson.explore.starterCode;
    this.editor?.setValue(saved !== null ? saved : starter);

    // Show Check Code button only during Practice step
    this.dom.checkChallengeBtn.classList.toggle('hidden', this.currentStep !== 2);
    if (this.currentStep !== 2) this.hideCheckBanner();

    this._updateStepperUI();
    this.renderCurrentStep();
    this._updateFooterNav();
    this.dom.stepContent.scrollTop = 0;

    if (this.currentLesson) {
      this.scheduleCloudSync(this.currentLesson.id, { immediate: false });
    }
  }

  _updateStepperUI() {
    const prog = this.store.getLessonProg(this.currentLesson.id);
    const doneFlags = [true, prog.exploreDone, prog.practiceDone, prog.quizDone];

    this.dom.lessonStepper.querySelectorAll('.step-tab').forEach((btn) => {
      const idx = Number(btn.dataset.step);
      btn.classList.toggle('active', idx === this.currentStep);
      btn.classList.toggle('completed', Boolean(doneFlags[idx]));
    });
  }

  _updateFooterNav() {
    this.dom.prevStepBtn.disabled = this.currentStep === 0;
    const isLastStep = this.currentStep === 3;
    this.dom.nextStepBtn.classList.toggle('hidden', isLastStep);

    const canGoNextLesson =
      this.currentLesson.id < LESSONS.length &&
      (this.store.isLessonCompleted(this.currentLesson.id) || this.store.state.teacherMode);
    this.dom.nextLessonBtn.classList.toggle('hidden', !(isLastStep && canGoNextLesson));
  }

  renderCurrentStep() {
    const lesson = this.currentLesson;
    const container = this.dom.stepContent;

    if (this.currentStep === 0) {
      // STEP 1: CONCEPT BITE (LEARN)
      const { analogyTitle, analogyText, explanation, syntaxLabel, syntaxCode, takeaways, proTip, localLabNote } = lesson.learn;
      container.innerHTML = `
        <h2>💡 Concept Bite</h2>
        <div class="analogy-card">
          <div class="analogy-title">🧠 Real-World Analogy: ${this._escapeHtml(analogyTitle)}</div>
          <div>${analogyText}</div>
        </div>
        ${explanation.map((p) => `<p>${p}</p>`).join('')}
        <div class="syntax-box">
          <span class="syntax-box-label">${this._escapeHtml(syntaxLabel || 'Python Syntax')}</span>
          <pre>${this._escapeHtml(syntaxCode)}</pre>
        </div>
        ${proTip ? `<div class="callout-tip">${proTip}</div>` : ''}
        ${localLabNote ? `<div class="callout-lab">${localLabNote}</div>` : ''}
        <h3>✨ Key Takeaways</h3>
        <ul>
          ${takeaways.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      `;
    } else if (this.currentStep === 1) {
      // STEP 2: GUIDED EXAMPLE (EXPLORE)
      const { intro, tryIdeas } = lesson.explore;
      const prog = this.store.getLessonProg(lesson.id);
      container.innerHTML = `
        <h2>🔬 Guided Example (Explore)</h2>
        <p>${intro}</p>
        <div class="callout-tip">
          <strong>Your Turn to Experiment:</strong> The example code is loaded in the editor on the right. Press <strong>▶ Run Code</strong> (or <code>Ctrl/Cmd + Enter</code>) to see it in action!
        </div>
        <h3>🧪 Try Tweaking This!</h3>
        <ul>
          ${tryIdeas.map((idea) => `<li>${idea}</li>`).join('')}
        </ul>
        <div class="action-row">
          <button id="reloadExampleBtn" class="btn btn-secondary btn-sm">↺ Reload Fresh Example</button>
          <button id="runFromGuideBtn" class="btn btn-primary btn-sm">▶ Run Example Now</button>
        </div>
        ${prog.exploreDone ? '<p style="color:#15803d;font-weight:600;">✅ Explored! (+15 XP earned)</p>' : ''}
      `;
      container.querySelector('#reloadExampleBtn').addEventListener('click', () => {
        this.store.clearSavedCode(lesson.id, 'explore');
        this.editor.setValue(lesson.explore.starterCode);
        this.showToast('Example code reloaded.', 'info');
      });
      container.querySelector('#runFromGuideBtn').addEventListener('click', () => this.handleRunCode());
    } else if (this.currentStep === 2) {
      // STEP 3: INTERACTIVE CODING CHALLENGE (PRACTICE)
      const { title, instructions, requirements, hints, solution, beforeNote } = lesson.practice;
      const prog = this.store.getLessonProg(lesson.id);
      const canShowSolution = this.store.state.teacherMode || (prog.attempts || 0) >= 1 || prog.practiceDone;

      container.innerHTML = `
        <h2>🛠️ Coding Challenge: ${this._escapeHtml(title)}</h2>
        ${beforeNote ? `<div class="callout-tip">${beforeNote}</div>` : ''}
        <div class="mission-card">
          <div class="mission-card-header">🎯 Mission Brief</div>
          <p style="margin-bottom:8px;">${instructions}</p>
          <ul style="margin-bottom:0;">
            ${requirements.map((r) => `<li>${r}</li>`).join('')}
          </ul>
        </div>
        <div class="action-row">
          <button id="practiceRunBtn" class="btn btn-secondary btn-sm">▶ Test Run</button>
          <button id="practiceCheckBtn" class="btn btn-check btn-sm">✅ Check My Code</button>
        </div>
        ${prog.practiceDone ? '<p style="color:#15803d;font-weight:700;">🏆 Challenge Passed! (+40 XP earned) — Head to Step 4: Boss Quiz!</p>' : ''}
        <h3>💡 Need a Hint?</h3>
        ${hints
          .map(
            (h, i) => `
          <details class="hint-accordion" data-hint-item="true">
            <summary>Hint ${i + 1}</summary>
            <div class="hint-body">${h}</div>
          </details>`
          )
          .join('')}
        ${
          canShowSolution
            ? `
          <details class="hint-accordion">
            <summary>🔑 Example Solution (${this.store.state.teacherMode ? 'Teacher Mode' : 'Unlocked'})</summary>
            <div class="hint-body">
              <div class="syntax-box" style="margin:6px 0;"><pre>${this._escapeHtml(solution)}</pre></div>
              <button id="loadSolutionBtn" class="btn btn-ghost btn-xs">Load Solution into Editor</button>
            </div>
          </details>`
            : `<p style="font-size:12.5px;color:var(--text-muted);margin-top:10px;">Try running <strong>✅ Check My Code</strong> at least once to unlock the Example Solution if you get stuck!</p>`
        }
      `;

      container.querySelector('#practiceRunBtn').addEventListener('click', () => this.handleRunCode());
      container.querySelector('#practiceCheckBtn').addEventListener('click', () => this.handleCheckChallenge());
      container.querySelectorAll('details[data-hint-item="true"]').forEach((detailsEl) => {
        detailsEl.addEventListener('toggle', () => {
          if (detailsEl.open) {
            this._markActivity();
            this.store.incrementHintsUsed(lesson.id);
            this.scheduleCloudSync(lesson.id, { immediate: false });
          }
        });
      });
      const loadSolBtn = container.querySelector('#loadSolutionBtn');
      if (loadSolBtn) {
        loadSolBtn.addEventListener('click', () => {
          this.editor.setValue(solution);
          this.store.setSavedCode(lesson.id, 'practice', solution);
          this.showToast('Solution loaded into editor.', 'info');
        });
      }
    } else if (this.currentStep === 3) {
      // STEP 4: QUICK QUIZ / BOSS CHECK
      this._renderQuizStep(lesson, container);
    }
  }

  _renderQuizStep(lesson, container) {
    const isCompleted = this.store.isLessonCompleted(lesson.id);
    const quizHtml = lesson.quiz
      .map((q, qIdx) => {
        const chosen = this.quizSelections[qIdx];
        const optsHtml = q.options
          .map((opt, optIdx) => {
            let cls = 'quiz-option-btn';
            if (this.quizSubmitted) {
              if (optIdx === q.correctIndex) cls += ' correct';
              else if (chosen === optIdx) cls += ' wrong';
            } else if (chosen === optIdx) {
              cls += ' selected';
            }
            return `<button class="${cls}" data-q="${qIdx}" data-opt="${optIdx}">${this._escapeHtml(opt)}</button>`;
          })
          .join('');

        let fbHtml = '';
        if (this.quizSubmitted) {
          const isRight = chosen === q.correctIndex;
          fbHtml = `<div class="quiz-feedback ${isRight ? 'correct' : 'wrong'}">
            ${isRight ? '✅ Correct! ' : '❌ Not quite! '}${this._escapeHtml(q.explanation)}
          </div>`;
        }

        return `
          <div class="quiz-question-card">
            <div class="quiz-q-title">Q${qIdx + 1}. ${this._escapeHtml(q.question)}</div>
            <div class="quiz-options">${optsHtml}</div>
            ${fbHtml}
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <h2>🏅 Boss Check Quiz</h2>
      <p>Answer ${lesson.quiz.length === 1 ? 'this question' : 'these questions'} correctly to complete <strong>Lesson ${lesson.id}</strong> and unlock the next mission!</p>
      ${quizHtml}
      <div class="action-row">
        <button id="submitQuizBtn" class="btn btn-primary">Submit Quiz Answers</button>
        ${this.quizSubmitted ? '<button id="retryQuizBtn" class="btn btn-secondary">Try Again</button>' : ''}
      </div>
      ${
        isCompleted
          ? `
        <div class="lesson-complete-banner">
          <h3>🎉 Lesson ${lesson.id} Complete!</h3>
          <p style="margin-bottom:0;">${
            lesson.id < LESSONS.length
              ? `You unlocked <strong>Lesson ${lesson.id + 1}</strong>! Click <strong>Next Lesson →</strong> below to continue.`
              : '🏆 CONGRATULATIONS! You completed all 30 lessons of the io Tech Center Python Academy!'
          }</p>
        </div>`
          : ''
      }
    `;

    container.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.quizSubmitted) return;
        const qIdx = Number(btn.dataset.q);
        const optIdx = Number(btn.dataset.opt);
        this.quizSelections[qIdx] = optIdx;
        this._renderQuizStep(lesson, container);
      });
    });

    container.querySelector('#submitQuizBtn').addEventListener('click', () => {
      if (Object.keys(this.quizSelections).length < lesson.quiz.length) {
        this.showToast('Please select an answer for every question first!', 'warning');
        return;
      }
      this.quizSubmitted = true;
      const allCorrect = lesson.quiz.every((q, i) => this.quizSelections[i] === q.correctIndex);
      if (allCorrect) {
        const { gainedXp, newlyCompleted } = this.store.markQuizAndLessonComplete(lesson.id);
        this.renderHeaderStats();
        this.renderSidebar();
        this._updateStepperUI();
        this._updateFooterNav();
        this.scheduleCloudSync(lesson.id, { immediate: true });
        if (newlyCompleted) {
          this.fireConfetti();
          this.showToast(`🎉 Lesson ${lesson.id} Complete! +${gainedXp} XP`, 'success');
        } else {
          this.showToast('All quiz answers correct! 🎉', 'success');
        }
      } else {
        this.showToast('Review the feedback and click "Try Again"!', 'warning');
      }
      this._renderQuizStep(lesson, container);
    });

    const retryBtn = container.querySelector('#retryQuizBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        this.quizSelections = {};
        this.quizSubmitted = false;
        this._renderQuizStep(lesson, container);
      });
    }
  }

  /* ==================== PYTHON EXECUTION & CHECKING ==================== */
  async handleRunCode() {
    if (this.runner.isRunning) return;
    const code = this.editor.getValue();
    this.clearTerminal();
    this.hideCheckBanner();
    this._setRunningUI(true);

    try {
      const res = await this.runner.runCode(code, {
        onOutput: (chunk, isErr) => {
          this.appendTerminal(chunk, isErr ? 'err' : 'out');
        },
        onInputRequest: (promptText, submitAnswer) => {
          this._showInlineInput(promptText, submitAnswer);
        },
      });

      this._handleVisualResults(res);
      this._updateVirtualFiles(res.vfiles);

      if (res.error) {
        this.appendTerminal(`\n❌ ${res.error}\n`, 'err');
        if (this.currentLesson && this.currentStep === 2) {
          this.store.recordPracticeRun(this.currentLesson.id, this._formatOneLineError(res.error));
          this.scheduleCloudSync(this.currentLesson.id, { immediate: true });
        }
      } else {
        if (!res.stdout && (!res.turtleCommands || res.turtleCommands.length === 0) && !res.tkState?.created) {
          this.appendTerminal('(Program finished with no output.)\n', 'sys');
        } else {
          this.appendTerminal('\n✓ Finished running.\n', 'ok');
        }
        // Track practice runs as attempts too
        if (this.currentLesson && this.currentStep === 2) {
          this.store.recordPracticeRun(this.currentLesson.id, null);
        }
        // Award explore XP if on step 0 or 1
        if (this.currentStep <= 1 && this.currentLesson) {
          const gained = this.store.markExploreDone(this.currentLesson.id);
          if (gained > 0) {
            this.renderHeaderStats();
            this._updateStepperUI();
            this.showToast(`Great experimenting! +${gained} XP`, 'success');
            if (this.currentStep === 1) this.renderCurrentStep();
          }
        }
        if (this.currentLesson) {
          this.scheduleCloudSync(this.currentLesson.id, { immediate: true });
        }
      }
    } catch (err) {
      this.appendTerminal(`\n⚠️ Runner error: ${err.message}\n`, 'err');
    } finally {
      this._hideInlineInput();
      this._setRunningUI(false);
    }
  }

  async handleCheckChallenge() {
    if (this.runner.isRunning || !this.currentLesson) return;
    const code = this.editor.getValue();
    this.clearTerminal();
    this.appendTerminal('🔍 Checking your solution...\n', 'sys');
    this._setRunningUI(true);

    try {
      const result = await this.runner.verifyChallenge(code, this.currentLesson.practice.check);
      if (result.runRes) {
        if (result.runRes.stdout) {
          this.appendTerminal(result.runRes.stdout + '\n', 'out');
        }
        this._handleVisualResults(result.runRes);
        this._updateVirtualFiles(result.runRes.vfiles);
      }

      const errSummary = result.passed
        ? null
        : this._formatOneLineError(
            result.runRes?.error || result.message,
            result.runRes?.error ? '' : 'Check failed: '
          );
      const gainedXp = this.store.recordPracticeAttempt(this.currentLesson.id, result.passed, errSummary);
      this.showCheckBanner(result.passed, result.message);

      if (result.passed) {
        this.renderHeaderStats();
        this._updateStepperUI();
        this.showToast(
          gainedXp > 0 ? `🏆 Challenge Passed! +${gainedXp} XP` : '🏆 Challenge Passed!',
          'success'
        );
      }
      this.scheduleCloudSync(this.currentLesson.id, { immediate: true });
      // Refresh Practice pane so solution unlock / passed badge updates
      if (this.currentStep === 2) {
        this.renderCurrentStep();
      }
    } catch (err) {
      this.showCheckBanner(false, `Check error: ${err.message}`);
    } finally {
      this._setRunningUI(false);
    }
  }

  _handleVisualResults(res) {
    if (!res) return;
    if (res.turtleCommands && res.turtleCommands.length > 0) {
      if (this.dom.visualStage.classList.contains('hidden')) {
        this._configureVisualStage('turtle');
      }
      this.turtleRenderer.renderCommands(res.turtleCommands, true);
    }
    if (res.tkState && res.tkState.created) {
      if (this.dom.visualStage.classList.contains('hidden')) {
        this._configureVisualStage('tkinter');
      }
      const syncEntry = (wid, val) => this.runner.setTkEntry(wid, val);
      const triggerBtn = (wid) => {
        const update = this.runner.triggerTkButton(wid, (chunk, isErr) => {
          this.appendTerminal(chunk, isErr ? 'err' : 'out');
        });
        if (update?.error) {
          this.appendTerminal(`\n❌ Button error: ${update.error}\n`, 'err');
        }
        if (update?.tkState) {
          this.tkRenderer.renderState(update.tkState, triggerBtn, syncEntry);
        }
      };
      this.tkRenderer.renderState(res.tkState, triggerBtn, syncEntry);
    }
  }

  _updateVirtualFiles(vfiles) {
    if (Array.isArray(vfiles) && vfiles.length > 0) {
      this.dom.virtualFilesBadge.classList.remove('hidden');
      this.dom.virtualFilesBadge.textContent = `📁 ${vfiles.length} file${vfiles.length === 1 ? '' : 's'}: ${vfiles.slice(0, 3).join(', ')}`;
    } else {
      this.dom.virtualFilesBadge.classList.add('hidden');
    }
  }

  _setRunningUI(running) {
    this.dom.runCodeBtn.disabled = running;
    this.dom.checkChallengeBtn.disabled = running;
    this.dom.stopCodeBtn.classList.toggle('hidden', !running);
  }

  _showInlineInput(promptText, onSubmit) {
    this.dom.terminalInputPrompt.textContent = promptText || 'Input:';
    this.dom.terminalInputField.value = '';
    this.dom.terminalInputForm.classList.remove('hidden');
    this.dom.terminalInputField.focus();

    const handler = (e) => {
      e.preventDefault();
      const val = this.dom.terminalInputField.value;
      this.dom.terminalInputForm.removeEventListener('submit', handler);
      this._hideInlineInput();
      this.appendTerminal(`${promptText || ''}${val}\n`, 'in');
      onSubmit(val);
    };
    this.dom.terminalInputForm.addEventListener('submit', handler);
  }

  _hideInlineInput() {
    this.dom.terminalInputForm.classList.add('hidden');
  }

  clearTerminal() {
    this.dom.terminalOutput.innerHTML = '';
  }

  appendTerminal(text, kind = 'out') {
    const span = document.createElement('span');
    span.className = `term-line-${kind}`;
    span.textContent = text;
    this.dom.terminalOutput.appendChild(span);
    this.dom.terminalOutput.scrollTop = this.dom.terminalOutput.scrollHeight;
  }

  showCheckBanner(passed, message) {
    this.dom.checkResultBanner.className = `check-result-banner ${passed ? 'pass' : 'fail'}`;
    this.dom.checkResultBanner.textContent = `${passed ? '✅' : '💡'} ${message}`;
    this.dom.checkResultBanner.classList.remove('hidden');
  }

  hideCheckBanner() {
    this.dom.checkResultBanner.classList.add('hidden');
  }

  /* ==================== SORTING VISUALIZER (LESSON 30) ==================== */
  _renderSortBars(comparing = [], sortedIndices = []) {
    this.dom.sortBars.innerHTML = '';
    const maxVal = Math.max(...this.sortData, 100);
    this.sortData.forEach((val, idx) => {
      const bar = document.createElement('div');
      bar.className = 'sort-bar';
      if (comparing.includes(idx)) bar.classList.add('comparing');
      else if (sortedIndices.includes(idx)) bar.classList.add('sorted');
      bar.style.height = `${Math.max(24, Math.round((val / maxVal) * 100))}px`;
      bar.textContent = val;
      this.dom.sortBars.appendChild(bar);
    });
  }

  async _animateBubbleSort() {
    const token = ++this.sortCancelToken;
    this.sortAnimating = true;
    const arr = [...this.sortData];
    const sorted = [];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (token !== this.sortCancelToken) return;
        this.dom.sortStatus.textContent = `Bubble Sort: comparing ${arr[j]} and ${arr[j + 1]}…`;
        this._renderSortBars([j, j + 1], sorted);
        await new Promise((r) => setTimeout(r, 260));
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          this.sortData = [...arr];
          this.dom.sortStatus.textContent = `Swapped ${arr[j + 1]} and ${arr[j]}!`;
          this._renderSortBars([j, j + 1], sorted);
          await new Promise((r) => setTimeout(r, 260));
        }
      }
      sorted.push(arr.length - 1 - i);
    }
    this._renderSortBars([], arr.map((_, i) => i));
    this.dom.sortStatus.textContent = '✅ Bubble Sort complete! Largest values bubbled to the right.';
    this.sortAnimating = false;
  }

  async _animateSelectionSort() {
    const token = ++this.sortCancelToken;
    this.sortAnimating = true;
    const arr = [...this.sortData];
    const sorted = [];
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        if (token !== this.sortCancelToken) return;
        this.dom.sortStatus.textContent = `Selection Sort: scanning for smallest (current min: ${arr[minIdx]})…`;
        this._renderSortBars([minIdx, j], sorted);
        await new Promise((r) => setTimeout(r, 220));
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        this.sortData = [...arr];
      }
      sorted.push(i);
      this._renderSortBars([], sorted);
      await new Promise((r) => setTimeout(r, 220));
    }
    this.dom.sortStatus.textContent = '✅ Selection Sort complete! Placed smallest values from left to right.';
    this.sortAnimating = false;
  }

  /* ==================== TOASTS & CONFETTI ==================== */
  showToast(message, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    this.dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  fireConfetti() {
    const canvas = this.dom.confettiCanvas;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#0ea5a4'];
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      r: 4 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 6,
      vy: 3 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
    }));

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += 0.1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.65);
        ctx.restore();
      }
      frame++;
      if (frame < 110) {
        requestAnimationFrame(draw);
      } else {
        canvas.classList.add('hidden');
      }
    };
    requestAnimationFrame(draw);
  }

  /* ==================== AUTHENTICATION & SUPABASE CLOUD SYNC ==================== */
  openLoginModal() {
    this.dom.loginErrorMsg.classList.add('hidden');
    this.dom.loginCodeInput.value = '';
    this.dom.loginModal.classList.remove('hidden');
    setTimeout(() => this.dom.loginCodeInput.focus(), 40);
  }

  closeLoginModal(markDismissed = false) {
    if (markDismissed) {
      this.store.dismissGuestWelcome();
    }
    this.dom.loginModal.classList.add('hidden');
  }

  renderAuthUI() {
    const auth = this.store.state.authUser;
    const isTeacher = auth?.role === 'teacher';
    const isStudent = auth?.role === 'student';
    const isLoggedIn = Boolean(auth);

    this.dom.openTeacherDashboardBtn.classList.toggle('hidden', !isTeacher);
    this.dom.cloudSyncBadge.classList.toggle('hidden', !isStudent);
    this.dom.logoutBtn.classList.toggle('hidden', !isLoggedIn);
    this.dom.logoutDivider.classList.toggle('hidden', !isLoggedIn);

    this.dom.accountMenuBtn.classList.toggle('signed-in-student', isStudent);
    this.dom.accountMenuBtn.classList.toggle('signed-in-teacher', isTeacher);

    if (isLoggedIn) {
      const icon = isTeacher ? '👩‍🏫' : '👤';
      this.dom.authUserLabel.textContent = `${icon} ${auth.student_name}`;
      this.dom.dropdownUserName.textContent = auth.student_name;
      this.dom.dropdownUserCode.textContent = auth.login_code;
      this.dom.studentLoginBtn.textContent = '🔄 Switch Account';
    } else {
      this.dom.authUserLabel.textContent = '🔑 Login';
      this.dom.dropdownUserName.textContent = 'Guest Mode';
      this.dom.dropdownUserCode.textContent = 'Local Only';
      this.dom.studentLoginBtn.textContent = '🔑 Enter Class Login Code';
    }
  }

  _setSyncBadge(status, label) {
    if (!this.dom.cloudSyncBadge) return;
    const isStudent = this.store.state.authUser?.role === 'student';
    this.dom.cloudSyncBadge.className = `sync-chip${status ? ` ${status}` : ''}${isStudent ? '' : ' hidden'}`;
    const cleanText = String(label || 'Synced').replace(/^[^\w]+/u, '').trim();
    if (this.dom.cloudSyncText) {
      this.dom.cloudSyncText.textContent = cleanText;
    }
    this.dom.cloudSyncBadge.title = `Cloud Sync: ${cleanText}`;
  }

  async handleLoginSubmit() {
    const rawCode = this.dom.loginCodeInput.value;
    this.dom.loginErrorMsg.classList.add('hidden');
    this.dom.loginSubmitBtn.disabled = true;
    this.dom.loginSubmitBtn.textContent = 'Checking…';

    const { user, error } = await lookupUserByLoginCode(rawCode);

    this.dom.loginSubmitBtn.disabled = false;
    this.dom.loginSubmitBtn.textContent = 'Enter Class Code';

    if (error || !user) {
      this.dom.loginErrorMsg.textContent = error || 'Invalid login code.';
      this.dom.loginErrorMsg.classList.remove('hidden');
      return;
    }

    this.store.setAuthUser(user);
    this.dom.teacherModeToggle.checked = Boolean(this.store.state.teacherMode);
    this.renderAuthUI();
    this.closeLoginModal(false);

    if (user.role === 'teacher') {
      this.renderSidebar();
      if (this.currentStep === 2) this.renderCurrentStep();
      this._updateFooterNav();
      this.showToast(
        `Welcome, ${user.student_name}! Teacher Mode & Class Dashboard enabled.`,
        'success'
      );
    } else {
      await this._hydrateSignedInStudent(user, { silent: false });
    }
  }

  async _hydrateSignedInStudent(user, { silent = false } = {}) {
    this._setSyncBadge('saving', '☁️ Syncing…');
    const { rows, error, offline } = await fetchStudentProgress(user.login_code);

    if (error) {
      this._setSyncBadge('offline', offline ? '💾 Offline' : '⚠️ Sync Error');
      if (!silent) {
        this.showToast(`Signed in as ${user.student_name} (offline fallback active).`, 'warning');
      }
      return;
    }

    this.store.hydrateFromCloud(rows);
    this.renderHeaderStats();
    this.renderSidebar();
    this.loadLesson(this.store.state.currentLessonId || 1, 0);
    this._setSyncBadge('', '☁️ Synced');

    if (!silent) {
      const done = this.store.state.completedLessons.length;
      this.showToast(
        `Welcome back, ${user.student_name}! Loaded ${done}/30 lessons from cloud.`,
        'success'
      );
    }
  }

  handleLogout() {
    const prevName = this.store.state.authUser?.student_name || 'User';
    // Flush any pending timers
    for (const timer of this._syncTimers.values()) {
      clearTimeout(timer);
    }
    this._syncTimers.clear();

    this.store.clearAuthUser();
    this.dom.teacherModeToggle.checked = Boolean(this.store.state.teacherMode);
    this.renderAuthUI();
    this.renderSidebar();
    if (this.currentStep === 2) this.renderCurrentStep();
    this._updateFooterNav();
    this.showToast(`Logged out of ${prevName}. Now in Guest mode.`, 'info');
  }

  /**
   * Schedule an upsert to public.student_progress for logged-in students.
   * Debounced (1500ms) while typing; immediate when running code, passing a challenge, or finishing a quiz.
   */
  scheduleCloudSync(lessonId, { immediate = false } = {}) {
    const auth = this.store.state.authUser;
    if (!auth || auth.role !== 'student') return;

    const existing = this._syncTimers.get(lessonId);
    if (existing) clearTimeout(existing);

    if (immediate) {
      this._syncTimers.delete(lessonId);
      this._performCloudSync(lessonId);
      return;
    }

    this._setSyncBadge('saving', '☁️ Saving…');
    const timer = setTimeout(() => {
      this._syncTimers.delete(lessonId);
      this._performCloudSync(lessonId);
    }, 1500);
    this._syncTimers.set(lessonId, timer);
  }

  async _performCloudSync(lessonId) {
    const auth = this.store.state.authUser;
    if (!auth || auth.role !== 'student') return;

    const lesson = getLessonById(lessonId);
    const prog = this.store.getLessonProg(lessonId);
    const practiceCode = this.store.getSavedCode(lessonId, 'practice');
    const exploreCode = this.store.getSavedCode(lessonId, 'explore');
    const savedCode = practiceCode ?? exploreCode ?? this.editor?.getValue() ?? '';

    this._setSyncBadge('saving', '☁️ Saving…');

    const res = await upsertLessonProgress({
      login_code: auth.login_code,
      lesson_id: lessonId,
      lesson_title: lesson ? lesson.title : `Lesson ${lessonId}`,
      completed: this.store.isLessonCompleted(lessonId),
      xp_earned: this.store.getLessonXp(lessonId),
      saved_code: savedCode,
      time_spent_sec: prog.timeSpentSec || 0,
      attempts: prog.attempts || 0,
      last_error: this.store.isLessonCompleted(lessonId) ? null : (prog.lastError || null),
      current_step: prog.currentStep || 'learn',
      hints_used: prog.hintsUsed || 0,
    });

    if (res.ok) {
      this._setSyncBadge('', '☁️ Synced');
    } else {
      this._setSyncBadge('offline', res.offline ? '💾 Local Only' : '⚠️ Retry');
    }
  }

  /* ==================== SMART ACTIVE TIMER & ERROR FORMATTING ==================== */
  _markActivity() {
    this._lastActivityAt = Date.now();
  }

  _startActiveTimer() {
    const bump = () => this._markActivity();
    ['keydown', 'mousedown', 'pointerdown', 'touchstart', 'input'].forEach((evt) => {
      window.addEventListener(evt, bump, { passive: true });
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        if (this.currentLesson && this._unsavedActiveSeconds > 0) {
          this._flushActiveTime(this.currentLesson.id);
        }
      } else {
        this._markActivity();
      }
    });

    this._activeTimerId = setInterval(() => {
      if (!this.currentLesson) return;
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - this._lastActivityAt > IDLE_TIMEOUT_MS) return;

      this._unsavedActiveSeconds += 1;
      const shouldSaveLocal = this._unsavedActiveSeconds % 5 === 0;
      this.store.addLessonTime(this.currentLesson.id, 1, shouldSaveLocal);

      if (this._unsavedActiveSeconds % 30 === 0) {
        this.scheduleCloudSync(this.currentLesson.id, { immediate: true });
      }
    }, 1000);
  }

  _flushActiveTime(lessonId) {
    this._unsavedActiveSeconds = 0;
    this.store.save();
    this.scheduleCloudSync(lessonId, { immediate: true });
  }

  _formatOneLineError(rawErr, prefix = '') {
    if (!rawErr) return null;
    const lines = String(rawErr)
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const core = lines.length > 0 ? lines[lines.length - 1] : String(rawErr).trim();
    const cleaned = core.replace(/^Your code ran into an error:\s*/i, '').replace(/\s+/g, ' ');
    const full = prefix && !cleaned.toLowerCase().startsWith(prefix.toLowerCase())
      ? `${prefix}${cleaned}`
      : cleaned;
    return full.slice(0, 220);
  }

  _escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

new PythonAcademyApp();
