// io Tech Center — Teacher Dashboard & Auto Parent Learning Summary Modal
import { STAGES, LESSONS, getLessonById, getStageById } from '../data/curriculum.js';
import {
  fetchAllStudentsAndProgress,
  createStudentAccount,
  generateUniqueStudentCode,
  normalizeLoginCode,
} from './supabase-client.js';

const CONCEPT_GROUPS = [
  { ids: [1, 2], label: 'print(), variables & data types' },
  { ids: [3, 4], label: 'Python math, input() & f-strings' },
  { ids: [5, 6], label: 'conditionals & logic gates' },
  { ids: [7, 8], label: 'for/while loops' },
  { ids: [9], label: 'Turtle graphics & loop art' },
  { ids: [10, 11], label: 'strings & randomness' },
  { ids: [13, 14], label: 'functions & return values' },
  { ids: [15], label: 'lists & iteration' },
  { ids: [17], label: 'dictionaries' },
  { ids: [19, 20], label: '2D grids & try/except error handling' },
  { ids: [21, 22], label: 'file reading/writing & standard library' },
  { ids: [25, 26], label: 'object-oriented programming (classes & objects)' },
  { ids: [27, 28], label: 'Tkinter desktop GUIs' },
  { ids: [30], label: 'sorting algorithms (Bubble & Selection Sort)' },
];

const PROJECT_NAMES = {
  6: 'Amusement Park Ticket & Height Checker',
  12: 'Advanced Number Guessing Game',
  14: 'Universal Measurement Converter',
  16: 'Word Guessing Game (Hangman)',
  18: 'Store Inventory & Value Manager',
  23: 'Kingdom Text Adventure Game (Core)',
  24: 'Kingdom Text Adventure Game (Save/Load)',
  29: 'Desktop GUI App',
  30: 'Game Leaderboard & Sorting Lab',
};

function joinNatural(items) {
  if (!items || items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function formatDateTime(isoStr) {
  if (!isoStr) return 'No activity yet';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return 'Recently';
  const diffMs = Date.now() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function formatDuration(totalSec) {
  const sec = Math.max(0, Math.round(Number(totalSec || 0)));
  if (sec < 60) return `${sec}s`;
  const mins = Math.floor(sec / 60);
  const remSec = sec % 60;
  if (mins < 60) return remSec > 0 ? `${mins}m ${remSec}s` : `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMin = mins % 60;
  return remMin > 0 ? `${hrs}h ${remMin}m` : `${hrs}h`;
}

function formatStepLabel(step) {
  const map = { learn: 'Learn', explore: 'Explore', practice: 'Practice', quiz: 'Quiz' };
  return map[String(step || 'learn').toLowerCase()] || 'Learn';
}

export function isRowStuck(row) {
  if (!row || row.completed) return false;
  return Number(row.attempts || 0) >= 4 || Number(row.time_spent_sec || 0) >= 600;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Compute student summary metrics & stuck-point diagnostics from their progress rows.
 */
export function computeStudentStats(student, rows) {
  const completedRows = rows.filter((r) => Boolean(r.completed));
  const completedIds = new Set(completedRows.map((r) => Number(r.lesson_id)));
  const totalXp = rows.reduce((sum, r) => sum + Number(r.xp_earned || 0), 0);
  const totalTimeSec = rows.reduce((sum, r) => sum + Math.max(0, Number(r.time_spent_sec || 0)), 0);
  const totalAttempts = rows.reduce((sum, r) => sum + Math.max(0, Number(r.attempts || 0)), 0);
  const totalHints = rows.reduce((sum, r) => sum + Math.max(0, Number(r.hints_used || 0)), 0);
  const avgTimeSec = rows.length > 0 ? Math.round(totalTimeSec / rows.length) : 0;

  const stuckRows = rows
    .filter((r) => isRowStuck(r))
    .sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));

  let latestTs = null;
  for (const r of rows) {
    if (r.updated_at && (!latestTs || new Date(r.updated_at) > new Date(latestTs))) {
      latestTs = r.updated_at;
    }
  }

  // Current stage = stage of first incomplete lesson (or Stage 5 if all 30 done)
  let nextLessonId = 30;
  for (let i = 1; i <= LESSONS.length; i++) {
    if (!completedIds.has(i)) {
      nextLessonId = i;
      break;
    }
  }
  const currentLessonObj = getLessonById(nextLessonId);
  const currentStageObj = getStageById(currentLessonObj.stage);

  // Fully completed stages
  const completedStages = [];
  for (const stage of STAGES) {
    const stageLessonIds = LESSONS.filter((l) => l.stage === stage.id).map((l) => l.id);
    if (stageLessonIds.every((id) => completedIds.has(id))) {
      completedStages.push(`Stage ${stage.id}`);
    }
  }

  return {
    student,
    rows: [...rows].sort((a, b) => Number(a.lesson_id) - Number(b.lesson_id)),
    completedIds,
    completedCount: completedIds.size,
    totalXp,
    totalTimeSec,
    avgTimeSec,
    totalAttempts,
    totalHints,
    stuckRows,
    latestTs,
    currentStageObj,
    nextLessonObj: currentLessonObj,
    completedStages,
  };
}

/**
 * Auto-generate a warm, parent-friendly English learning summary.
 */
export function generateParentSummary(stats) {
  const name = stats.student.student_name;
  const count = stats.completedCount;

  if (count === 0) {
    const started = stats.rows.length > 0;
    return started
      ? `${name} has started exploring the Python Explorer Academy at io Tech Center and is currently practicing Lesson ${stats.rows[0].lesson_id} in ${stats.currentStageObj.title}.`
      : `${name} is enrolled in the Python Explorer Academy at io Tech Center and is ready to begin Stage 1: Programming Foundations & Decision Logic!`;
  }

  const stagePhrase =
    stats.completedStages.length > 0
      ? ` (${joinNatural(stats.completedStages)} completed)`
      : ` (currently in Stage ${stats.currentStageObj.id}: ${stats.currentStageObj.shortTitle})`;

  const masteredConcepts = [];
  for (const group of CONCEPT_GROUPS) {
    if (group.ids.some((id) => stats.completedIds.has(id))) {
      masteredConcepts.push(group.label);
    }
  }

  const completedProjects = [];
  for (const [lidStr, projName] of Object.entries(PROJECT_NAMES)) {
    if (stats.completedIds.has(Number(lidStr))) {
      completedProjects.push(projName);
    }
  }

  let summary = `${name} has completed ${count}/30 lessons${stagePhrase} at io Tech Center with ${stats.totalXp} XP`;
  if (masteredConcepts.length > 0) {
    const shownConcepts = masteredConcepts.slice(-5); // Highlight recent + core mastery cleanly
    summary += `, mastering ${joinNatural(shownConcepts)}`;
  }
  summary += '.';

  if (completedProjects.length > 0) {
    const prefix = completedProjects.length === 1 ? 'Built the ' : 'Projects built: ';
    summary += ` ${prefix}${joinNatural(completedProjects)}.`;
  }

  if (count < 30) {
    summary += ` Next up: Lesson ${stats.nextLessonObj.id} (${stats.nextLessonObj.shortTitle}) in Stage ${stats.currentStageObj.id}!`;
  } else {
    summary += ` Congratulations—${name} graduated from the full 30-lesson io Tech Center Python Explorer Academy!`;
  }

  return summary;
}

export class TeacherDashboardModal {
  constructor({ onLoadCodeIntoIDE, onToast }) {
    this.onLoadCodeIntoIDE = onLoadCodeIntoIDE;
    this.onToast = onToast;

    this.activeTab = 'roster'; // 'roster' | 'create'
    this.studentsData = []; // array of stats objects
    this.selectedLoginCode = null;
    this.expandedCodeLessonId = null;
    this.searchQuery = '';
    this.lastCreatedStudent = null;
    this.loading = false;
    this.loadError = null;

    this._cacheDom();
    this._bindEvents();
  }

  _cacheDom() {
    this.modal = document.getElementById('teacherDashboardModal');
    this.closeBtn = document.getElementById('closeTeacherModalBtn');
    this.refreshBtn = document.getElementById('refreshDashboardBtn');
    this.tabRosterBtn = document.getElementById('tdTabRosterBtn');
    this.tabCreateBtn = document.getElementById('tdTabCreateBtn');
    this.rosterPane = document.getElementById('tdRosterPane');
    this.createPane = document.getElementById('tdCreatePane');
    this.rosterContent = document.getElementById('tdRosterContent');
    this.searchInput = document.getElementById('tdSearchInput');
    this.kpiStrip = document.getElementById('tdKpiStrip');

    // Tab 2 elements
    this.createForm = document.getElementById('tdCreateStudentForm');
    this.newNameInput = document.getElementById('tdNewStudentName');
    this.newCodeInput = document.getElementById('tdNewStudentCode');
    this.regenCodeBtn = document.getElementById('tdRegenCodeBtn');
    this.createBtn = document.getElementById('tdCreateSubmitBtn');
    this.createErrorEl = document.getElementById('tdCreateError');
    this.createdBanner = document.getElementById('tdCreatedBanner');
    this.quickRosterList = document.getElementById('tdQuickCodesList');
  }

  _bindEvents() {
    this.closeBtn?.addEventListener('click', () => this.close());
    this.modal?.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });

    this.refreshBtn?.addEventListener('click', () => this.refreshData());

    this.tabRosterBtn?.addEventListener('click', () => this.switchTab('roster'));
    this.tabCreateBtn?.addEventListener('click', () => this.switchTab('create'));

    this.searchInput?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this._renderRoster();
    });

    this.regenCodeBtn?.addEventListener('click', () => {
      this._fillFreshCode();
    });

    this.createForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this._handleCreateStudent();
    });
  }

  async open() {
    this.modal.classList.remove('hidden');
    this.switchTab('roster');
    await this.refreshData();
  }

  close() {
    this.modal.classList.add('hidden');
  }

  switchTab(tab) {
    this.activeTab = tab;
    this.tabRosterBtn.classList.toggle('active', tab === 'roster');
    this.tabCreateBtn.classList.toggle('active', tab === 'create');
    this.rosterPane.classList.toggle('hidden', tab !== 'roster');
    this.createPane.classList.toggle('hidden', tab !== 'create');
    if (tab === 'create') {
      if (!this.newCodeInput.value.trim()) {
        this._fillFreshCode();
      }
      this._renderQuickCodesList();
    }
  }

  _fillFreshCode() {
    const existing = this.studentsData.map((s) => s.student.login_code);
    this.newCodeInput.value = generateUniqueStudentCode(existing);
  }

  async refreshData() {
    this.loading = true;
    this.loadError = null;
    this._renderRoster();

    const { students, progressRows, error } = await fetchAllStudentsAndProgress();
    this.loading = false;

    if (error) {
      this.loadError = error;
      this._renderRoster();
      return;
    }

    const byCode = new Map();
    for (const row of progressRows) {
      const key = normalizeLoginCode(row.login_code);
      if (!byCode.has(key)) byCode.set(key, []);
      byCode.get(key).push(row);
    }

    this.studentsData = students.map((stu) => {
      const key = normalizeLoginCode(stu.login_code);
      return computeStudentStats(stu, byCode.get(key) || []);
    });

    this._fillFreshCode();
    this._renderKpis();
    this._renderRoster();
    this._renderQuickCodesList();
  }

  _renderKpis() {
    const totalStudents = this.studentsData.length;
    const totalCompleted = this.studentsData.reduce((s, x) => s + x.completedCount, 0);
    const avgCompleted = totalStudents ? (totalCompleted / totalStudents).toFixed(1) : '0';
    const totalXp = this.studentsData.reduce((s, x) => s + x.totalXp, 0);
    const stuckStudentsCount = this.studentsData.filter((x) => x.stuckRows.length > 0).length;

    this.kpiStrip.innerHTML = `
      <div class="td-kpi-card">
        <span class="td-kpi-label">Students</span>
        <span class="td-kpi-value">${totalStudents}</span>
      </div>
      <div class="td-kpi-card">
        <span class="td-kpi-label">Avg Lessons Done</span>
        <span class="td-kpi-value">${avgCompleted} / 30</span>
      </div>
      <div class="td-kpi-card">
        <span class="td-kpi-label">Total Class XP</span>
        <span class="td-kpi-value">⚡ ${totalXp.toLocaleString()}</span>
      </div>
      <div class="td-kpi-card${stuckStudentsCount > 0 ? ' td-kpi-alert' : ''}">
        <span class="td-kpi-label">Need Help (Stuck)</span>
        <span class="td-kpi-value">${stuckStudentsCount > 0 ? `⚠️ ${stuckStudentsCount}` : '✅ 0'}</span>
      </div>
    `;
  }

  _renderRoster() {
    if (this.loading) {
      this.rosterContent.innerHTML = `<div class="td-empty-state">⏳ Loading class roster &amp; progress from Supabase…</div>`;
      return;
    }

    if (this.loadError) {
      this.rosterContent.innerHTML = `<div class="td-error-box">⚠️ Could not load class data: ${escapeHtml(this.loadError)}</div>`;
      return;
    }

    const filtered = this.studentsData.filter((s) => {
      if (!this.searchQuery) return true;
      return (
        s.student.student_name.toLowerCase().includes(this.searchQuery) ||
        s.student.login_code.toLowerCase().includes(this.searchQuery)
      );
    });

    if (filtered.length === 0) {
      this.rosterContent.innerHTML = `
        <div class="td-empty-state">
          ${
            this.studentsData.length === 0
              ? 'No students enrolled yet. Switch to <strong>Generate New Student Codes</strong> to add your first student!'
              : 'No students match your search filter.'
          }
        </div>`;
      return;
    }

    const rowsHtml = filtered
      .map((s) => {
        const isSelected = this.selectedLoginCode === s.student.login_code;
        const pct = Math.round((s.completedCount / LESSONS.length) * 100);
        const detailHtml = isSelected ? this._buildStudentDetailHtml(s) : '';

        let stuckBadgeHtml = '';
        if (s.stuckRows.length > 0) {
          const primary = s.stuckRows[0];
          const extra = s.stuckRows.length > 1 ? ` (+${s.stuckRows.length - 1})` : '';
          const tip = s.stuckRows
            .map(
              (r) =>
                `L${r.lesson_id}: ${Number(r.attempts || 0)} tries, ${formatDuration(r.time_spent_sec)}`
            )
            .join(' | ');
          stuckBadgeHtml = `<span class="td-stuck-badge" title="${escapeHtml(tip)}">⚠️ Stuck on L${primary.lesson_id}${extra}</span>`;
        }

        return `
          <div class="td-student-card${isSelected ? ' expanded' : ''}${s.stuckRows.length > 0 ? ' has-stuck' : ''}" data-code="${escapeHtml(s.student.login_code)}">
            <div class="td-student-row" data-toggle-code="${escapeHtml(s.student.login_code)}">
              <div class="td-col-name">
                <span class="td-expand-chevron">${isSelected ? '▾' : '▸'}</span>
                <div>
                  <div class="td-name-line">
                    <span class="td-student-name">${escapeHtml(s.student.student_name)}</span>
                    ${stuckBadgeHtml}
                  </div>
                  <div class="td-sub-meta">
                    <span class="td-code-pill">${escapeHtml(s.student.login_code)}</span>
                    <span class="td-time-mini" title="Total Active Practice Time">⏱ ${escapeHtml(formatDuration(s.totalTimeSec))}</span>
                  </div>
                </div>
              </div>
              <div class="td-col-progress">
                <div class="td-prog-text"><strong>${s.completedCount} / 30</strong> lessons</div>
                <div class="td-prog-bar"><div class="td-prog-bar-fill" style="width:${pct}%"></div></div>
              </div>
              <div class="td-col-stage">
                <span class="td-stage-tag">Stage ${s.currentStageObj.id}: ${escapeHtml(s.currentStageObj.shortTitle)}</span>
              </div>
              <div class="td-col-xp">⚡ ${s.totalXp} XP</div>
              <div class="td-col-active">${escapeHtml(formatDateTime(s.latestTs))}</div>
            </div>
            ${detailHtml}
          </div>
        `;
      })
      .join('');

    this.rosterContent.innerHTML = rowsHtml;

    // Bind row expand/collapse
    this.rosterContent.querySelectorAll('[data-toggle-code]').forEach((rowEl) => {
      rowEl.addEventListener('click', () => {
        const code = rowEl.dataset.toggleCode;
        if (this.selectedLoginCode === code) {
          this.selectedLoginCode = null;
          this.expandedCodeLessonId = null;
        } else {
          this.selectedLoginCode = code;
          this.expandedCodeLessonId = null;
        }
        this._renderRoster();
      });
    });

    // Bind Copy Parent Summary button
    const copySummaryBtn = this.rosterContent.querySelector('#tdCopySummaryBtn');
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', async () => {
        const text = copySummaryBtn.dataset.summary || '';
        await this._copyText(text, 'Parent progress summary copied to clipboard!');
      });
    }

    // Bind Lesson Code Inspector rows
    this.rosterContent.querySelectorAll('[data-inspect-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lid = Number(btn.dataset.inspectLesson);
        this.expandedCodeLessonId = this.expandedCodeLessonId === lid ? null : lid;
        this._renderRoster();
      });
    });

    // Bind Copy Saved Code & Load into IDE buttons
    const copyCodeBtn = this.rosterContent.querySelector('#tdCopyStudentCodeBtn');
    if (copyCodeBtn) {
      copyCodeBtn.addEventListener('click', async () => {
        await this._copyText(copyCodeBtn.dataset.codeText || '', 'Student Python code copied!');
      });
    }

    const loadIdeBtn = this.rosterContent.querySelector('#tdLoadStudentCodeBtn');
    if (loadIdeBtn) {
      loadIdeBtn.addEventListener('click', () => {
        const lid = Number(loadIdeBtn.dataset.lessonId);
        const codeText = loadIdeBtn.dataset.codeText || '';
        const studentName = loadIdeBtn.dataset.studentName || 'Student';
        this.close();
        this.onLoadCodeIntoIDE?.(lid, codeText, studentName);
      });
    }
  }

  _buildStudentDetailHtml(stats) {
    const summaryText = generateParentSummary(stats);

    const lessonsListHtml =
      stats.rows.length === 0
        ? `<p class="td-muted-note">No saved lesson activity yet.</p>`
        : stats.rows
            .map((row) => {
              const lid = Number(row.lesson_id);
              const lessonObj = getLessonById(lid);
              const title = row.lesson_title || lessonObj?.title || `Lesson ${lid}`;
              const hasCode = typeof row.saved_code === 'string' && row.saved_code.trim().length > 0;
              const isOpen = this.expandedCodeLessonId === lid;
              const stuck = isRowStuck(row);
              const timeStr = formatDuration(row.time_spent_sec);
              const tries = Math.max(0, Number(row.attempts || 0));
              const hints = Math.max(0, Number(row.hints_used || 0));
              const stepLabel = formatStepLabel(row.current_step || (row.completed ? 'quiz' : 'learn'));
              const showErr = !row.completed && Boolean(row.last_error);

              return `
                <div class="td-lesson-item${isOpen ? ' open' : ''}${stuck ? ' stuck-row' : ''}">
                  <button type="button" class="td-lesson-item-btn" data-inspect-lesson="${lid}">
                    <span class="td-lesson-badge">${row.completed ? '✅' : stuck ? '⚠️' : '📝'}</span>
                    <span class="td-lesson-main">
                      <span class="td-lesson-title">Lesson ${lid}: ${escapeHtml(title)}</span>
                      <span class="td-step-pill td-step-${escapeHtml(stepLabel.toLowerCase())}">${escapeHtml(stepLabel)}</span>
                    </span>
                    <span class="td-diag-metric" title="Active Time Spent">⏱ ${escapeHtml(timeStr)}</span>
                    <span class="td-diag-metric" title="Practice Attempts & Hints Opened">${tries} ${tries === 1 ? 'try' : 'tries'} · ${hints} ${hints === 1 ? 'hint' : 'hints'}</span>
                    <span class="td-lesson-xp">⚡ ${Number(row.xp_earned || 0)} XP</span>
                    <span class="td-inspect-tag">${isOpen ? 'Hide ▴' : hasCode ? 'Code ▾' : 'Details ▾'}</span>
                  </button>
                  ${
                    showErr
                      ? `<div class="td-last-error-bar"><strong>Last Error:</strong> <code>${escapeHtml(row.last_error)}</code></div>`
                      : ''
                  }
                  ${
                    isOpen
                      ? `
                    <div class="td-code-inspector">
                      <div class="td-code-inspector-bar">
                        <span>🐍 Saved Python Code — Lesson ${lid} (${escapeHtml(stats.student.student_name)}) · Updated ${escapeHtml(formatDateTime(row.updated_at))}</span>
                        <div class="td-code-inspector-actions">
                          ${
                            hasCode
                              ? `
                            <button type="button" id="tdCopyStudentCodeBtn" class="btn btn-dark-ghost btn-xs" data-code-text="${escapeHtml(row.saved_code)}">📋 Copy Code</button>
                            <button type="button" id="tdLoadStudentCodeBtn" class="btn btn-run btn-xs" data-lesson-id="${lid}" data-student-name="${escapeHtml(stats.student.student_name)}" data-code-text="${escapeHtml(row.saved_code)}">▶ Open in IDE</button>
                          `
                              : ''
                          }
                        </div>
                      </div>
                      <pre class="td-code-pre">${
                        hasCode ? escapeHtml(row.saved_code) : '# No saved Python code for this lesson yet.'
                      }</pre>
                    </div>
                  `
                      : ''
                  }
                </div>
              `;
            })
            .join('');

    return `
      <div class="td-student-detail">
        <div class="td-student-kpi-bar">
          <div class="td-mini-kpi">
            <span class="td-mini-kpi-label">⏱ Total Active Time</span>
            <span class="td-mini-kpi-val">${escapeHtml(formatDuration(stats.totalTimeSec))}</span>
          </div>
          <div class="td-mini-kpi">
            <span class="td-mini-kpi-label">📊 Avg Time / Lesson</span>
            <span class="td-mini-kpi-val">${escapeHtml(formatDuration(stats.avgTimeSec))}</span>
          </div>
          <div class="td-mini-kpi">
            <span class="td-mini-kpi-label">🔁 Total Attempts</span>
            <span class="td-mini-kpi-val">${stats.totalAttempts}</span>
          </div>
          <div class="td-mini-kpi">
            <span class="td-mini-kpi-label">💡 Hints Used</span>
            <span class="td-mini-kpi-val">${stats.totalHints}</span>
          </div>
        </div>

        <div class="td-summary-box">
          <div class="td-summary-header">
            <span>💬 1-Click Parent Progress Summary</span>
            <button type="button" id="tdCopySummaryBtn" class="btn btn-primary btn-xs" data-summary="${escapeHtml(summaryText)}">📋 Copy Summary</button>
          </div>
          <p class="td-summary-text">${escapeHtml(summaryText)}</p>
        </div>

        <div class="td-lessons-section">
          <h4>📂 Per-Lesson Diagnostics &amp; Saved Python Code (Click any row to inspect code)</h4>
          <div class="td-lessons-list">${lessonsListHtml}</div>
        </div>
      </div>
    `;
  }

  async _handleCreateStudent() {
    const name = this.newNameInput.value.trim();
    const code = normalizeLoginCode(this.newCodeInput.value);

    this.createErrorEl.classList.add('hidden');
    if (!name) {
      this.createErrorEl.textContent = 'Please enter the student\'s full name.';
      this.createErrorEl.classList.remove('hidden');
      return;
    }

    this.createBtn.disabled = true;
    this.createBtn.textContent = 'Saving…';

    const { student, error } = await createStudentAccount({ student_name: name, login_code: code });

    this.createBtn.disabled = false;
    this.createBtn.textContent = '✨ Create Student Code';

    if (error) {
      this.createErrorEl.textContent = `Could not create student: ${error}`;
      this.createErrorEl.classList.remove('hidden');
      return;
    }

    this.lastCreatedStudent = student;
    this.newNameInput.value = '';
    this.onToast?.(`Created student code ${student.login_code} for ${student.student_name}!`, 'success');
    await this.refreshData();
    this._renderCreatedBanner();
  }

  _renderCreatedBanner() {
    if (!this.lastCreatedStudent) {
      this.createdBanner.classList.add('hidden');
      return;
    }
    const s = this.lastCreatedStudent;
    const shareText = `io Tech Center — Python Explorer Academy\nStudent: ${s.student_name}\nClass Login Code: ${s.login_code}`;

    this.createdBanner.classList.remove('hidden');
    this.createdBanner.innerHTML = `
      <div class="td-created-info">
        <strong>🎉 Student Ready!</strong>
        <span>${escapeHtml(s.student_name)} — Login Code: <code class="td-code-pill-lg">${escapeHtml(s.login_code)}</code></span>
      </div>
      <button type="button" id="tdCopyNewLoginBtn" class="btn btn-success btn-sm">📋 Copy Login Info</button>
    `;

    this.createdBanner.querySelector('#tdCopyNewLoginBtn').addEventListener('click', () => {
      this._copyText(shareText, `Copied login info for ${s.student_name}!`);
    });
  }

  _renderQuickCodesList() {
    if (!this.quickRosterList) return;
    if (this.studentsData.length === 0) {
      this.quickRosterList.innerHTML = `<p class="td-muted-note">No students yet. Use the form above to generate your first code!</p>`;
      return;
    }

    this.quickRosterList.innerHTML = this.studentsData
      .map((s) => {
        const stu = s.student;
        const shareText = `io Tech Center — Python Explorer Academy\nStudent: ${stu.student_name}\nClass Login Code: ${stu.login_code}`;
        return `
          <div class="td-quick-code-row">
            <div>
              <strong>${escapeHtml(stu.student_name)}</strong>
              <span class="td-code-pill">${escapeHtml(stu.login_code)}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-xs td-copy-quick-btn" data-share="${escapeHtml(shareText)}">📋 Copy Login Info</button>
          </div>
        `;
      })
      .join('');

    this.quickRosterList.querySelectorAll('.td-copy-quick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._copyText(btn.dataset.share || '', 'Student login info copied!');
      });
    });
  }

  async _copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      this.onToast?.(successMsg, 'success');
    } catch {
      this.onToast?.('Copy failed — please copy manually.', 'warning');
    }
  }
}
