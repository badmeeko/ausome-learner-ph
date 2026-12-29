// Ausome Learner PH — Dynamic Multi-Child Profile Manager, Token Board & Strengths-Based Insights
// Zero external dependencies; works offline in browser localStorage and Android WebView.

class AusomeProfileManager {
  constructor() {
    this.STORAGE_KEY = 'ausome_learner_profiles_v1';
    this.state = this.loadState();
  }

  createDefaultProfile(name = 'My Learner', avatar = '🌟') {
    const id = 'child_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    return {
      id,
      name,
      avatar,
      languageMode: 'bilingual', // 'bilingual' or 'english'
      sessionLength: 5,          // 5, 10, or 15 questions
      masteryTarget: 80,         // 80 or 100
      aacMode: 'builder',        // 'direct' or 'builder'
      manualNext: false,         // true = show "Next Question" button instead of auto-advance
      visibleModules: ['feelings', 'social', 'safety', 'comm', 'money'],
      sensory: {
        theme: 'calm',           // 'calm' or 'bright'
        reduceMotion: true,
        gentleSounds: true,
        voiceEnabled: true,
        sfxEnabled: true,
        focusMode: false,
        largeText: false,
        autoRead: true,
        speechRate: 0.90         // 0.75, 0.90, 1.0
      },
      helperCard: {
        caregiverName: '',
        caregiverPhone: '',
        calmingTip: 'Please speak softly and give me a quiet moment.'
      },
      tokenBoard: {
        starsEarned: 0,
        starGoal: 5,
        rewardName: '15 mins Favorite Play Time',
        rewardEmoji: '🎁',
        rewardPhoto: '',
        totalRedeemed: 0
      },
      moduleStats: {
        feelings: { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
        social:   { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
        safety:   { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
        comm:     { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
        money:    { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' }
      },
      moodLogs: [],        // { mood, label, ts }
      calmBreaksUsed: 0,
      calmBreakDays: {},   // { 'YYYY-MM-DD': count }
      customAacCards: [],  // { id, group, emoji, label, tagalog, photo, audioData }
      customRoutineSteps: { morning: [], afterschool: [], bedtime: [] },
      hiddenRoutineSteps: [],
      routineStepOrder: { morning: [], afterschool: [], bedtime: [] },
      socialStories: [],   // { id, title, emoji, steps: [{ emoji, text }] }
      flexBrainCompleted: [], // completed activity IDs in current cycle
      flexBrainCursor: 1,
      flexBrainTotalDone: 0,
      routineLogs: {},     // { 'YYYY-MM-DD': { checked: { 'morning_m_1': true }, claimed: { 'morning': true } } }
      parentNotes: [],     // { text, ts }
      createdAt: new Date().toISOString()
    };
  }

  ensureProfileSchema(p) {
    const def = this.createDefaultProfile(p.name || 'My Learner', p.avatar || '🌟');
    const customRoutineSteps = {
      morning: Array.isArray(p.customRoutineSteps?.morning) ? p.customRoutineSteps.morning : [],
      afterschool: Array.isArray(p.customRoutineSteps?.afterschool) ? p.customRoutineSteps.afterschool : [],
      bedtime: Array.isArray(p.customRoutineSteps?.bedtime) ? p.customRoutineSteps.bedtime : []
    };
    const routineStepOrder = {
      morning: Array.isArray(p.routineStepOrder?.morning) ? p.routineStepOrder.morning : [],
      afterschool: Array.isArray(p.routineStepOrder?.afterschool) ? p.routineStepOrder.afterschool : [],
      bedtime: Array.isArray(p.routineStepOrder?.bedtime) ? p.routineStepOrder.bedtime : []
    };
    return {
      ...def,
      ...p,
      sensory: { ...def.sensory, ...(p.sensory || {}) },
      helperCard: { ...def.helperCard, ...(p.helperCard || {}) },
      tokenBoard: { ...def.tokenBoard, ...(p.tokenBoard || {}) },
      moduleStats: { ...def.moduleStats, ...(p.moduleStats || {}) },
      moodLogs: Array.isArray(p.moodLogs) ? p.moodLogs : [],
      calmBreakDays: (p.calmBreakDays && typeof p.calmBreakDays === 'object') ? p.calmBreakDays : {},
      customAacCards: Array.isArray(p.customAacCards) ? p.customAacCards : [],
      customRoutineSteps,
      hiddenRoutineSteps: Array.isArray(p.hiddenRoutineSteps) ? p.hiddenRoutineSteps : [],
      routineStepOrder,
      socialStories: Array.isArray(p.socialStories) ? p.socialStories : [],
      flexBrainCompleted: Array.isArray(p.flexBrainCompleted) ? p.flexBrainCompleted : [],
      flexBrainCursor: Number(p.flexBrainCursor) >= 1 && Number(p.flexBrainCursor) <= 90 ? Number(p.flexBrainCursor) : 1,
      flexBrainTotalDone: typeof p.flexBrainTotalDone === 'number'
        ? p.flexBrainTotalDone
        : (Array.isArray(p.flexBrainCompleted) ? p.flexBrainCompleted.length : 0),
      routineLogs: (p.routineLogs && typeof p.routineLogs === 'object') ? p.routineLogs : {},
      parentNotes: Array.isArray(p.parentNotes) ? p.parentNotes : [],
      visibleModules: (Array.isArray(p.visibleModules) && p.visibleModules.length > 0) ? p.visibleModules : def.visibleModules
    };
  }

  loadState() {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search.includes('reset=1')) {
        localStorage.removeItem(this.STORAGE_KEY);
      }
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          parsed.profiles = parsed.profiles.map(p => this.ensureProfileSchema(p));
          if (!parsed.profiles.find(p => p.id === parsed.activeId)) {
            parsed.activeId = parsed.profiles[0].id;
          }
          if (typeof parsed.hasCompletedSetup !== 'boolean') parsed.hasCompletedSetup = false;
          if (typeof parsed.parentPin !== 'string') parsed.parentPin = '';
          return parsed;
        }
      }
    } catch (e) {}
    const starter = this.createDefaultProfile('My Learner', '🌟');
    const fresh = { activeId: starter.id, hasCompletedSetup: false, parentPin: '', profiles: [starter] };
    this.saveState(fresh);
    return fresh;
  }

  hasCompletedSetup() {
    return !!this.state.hasCompletedSetup;
  }

  completeSetup() {
    this.state.hasCompletedSetup = true;
    this.saveState();
  }

  getParentPin() {
    return String(this.state.parentPin || '');
  }

  setParentPin(pin) {
    const clean = String(pin || '').replace(/\D/g, '').slice(0, 4);
    this.state.parentPin = clean;
    this.saveState();
    return clean;
  }

  saveState(state = this.state) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  getAllProfiles() {
    return this.state.profiles;
  }

  getCurrentProfile() {
    return this.state.profiles.find(p => p.id === this.state.activeId) || this.state.profiles[0];
  }

  switchProfile(id) {
    if (this.state.profiles.some(p => p.id === id)) {
      this.state.activeId = id;
      this.saveState();
      return this.getCurrentProfile();
    }
    return null;
  }

  addProfile(name, avatar = '🌟') {
    const cleanName = String(name || '').trim() || 'New Learner';
    const child = this.createDefaultProfile(cleanName, avatar);
    this.state.profiles.push(child);
    this.state.activeId = child.id;
    this.saveState();
    return child;
  }

  updateCurrentProfile(patch) {
    const p = this.getCurrentProfile();
    if (!p) return null;
    if (patch.name !== undefined) p.name = String(patch.name).trim() || p.name;
    if (patch.avatar !== undefined) p.avatar = patch.avatar;
    if (patch.languageMode !== undefined) p.languageMode = patch.languageMode;
    if (patch.sessionLength !== undefined) p.sessionLength = Number(patch.sessionLength) || 5;
    if (patch.masteryTarget !== undefined) p.masteryTarget = Number(patch.masteryTarget) || 80;
    if (patch.aacMode !== undefined) p.aacMode = patch.aacMode === 'direct' ? 'direct' : 'builder';
    if (patch.manualNext !== undefined) p.manualNext = !!patch.manualNext;
    if (Array.isArray(patch.visibleModules)) {
      p.visibleModules = patch.visibleModules.length ? patch.visibleModules : ['feelings', 'social', 'safety', 'comm', 'money'];
    }
    if (patch.sensory) p.sensory = { ...p.sensory, ...patch.sensory };
    if (patch.helperCard) p.helperCard = { ...p.helperCard, ...patch.helperCard };
    if (patch.tokenBoard) p.tokenBoard = { ...p.tokenBoard, ...patch.tokenBoard };
    this.saveState();
    return p;
  }

  deleteProfile(id) {
    if (this.state.profiles.length <= 1) return false;
    this.state.profiles = this.state.profiles.filter(p => p.id !== id);
    if (this.state.activeId === id) {
      this.state.activeId = this.state.profiles[0].id;
    }
    this.saveState();
    return true;
  }

  awardStar(count = 1) {
    const p = this.getCurrentProfile();
    p.tokenBoard.starsEarned = (p.tokenBoard.starsEarned || 0) + count;
    this.saveState();
    return p.tokenBoard;
  }

  redeemTokenBoard() {
    const p = this.getCurrentProfile();
    p.tokenBoard.totalRedeemed = (p.tokenBoard.totalRedeemed || 0) + 1;
    p.tokenBoard.starsEarned = Math.max(0, (p.tokenBoard.starsEarned || 0) - (p.tokenBoard.starGoal || 5));
    this.saveState();
    return p.tokenBoard;
  }

  recordMood(mood, label) {
    const p = this.getCurrentProfile();
    p.moodLogs.unshift({ mood, label, ts: new Date().toISOString() });
    if (p.moodLogs.length > 40) p.moodLogs.length = 40;
    this.saveState();
  }

  recordCalmBreak() {
    const p = this.getCurrentProfile();
    p.calmBreaksUsed = (p.calmBreaksUsed || 0) + 1;
    if (!p.calmBreakDays || typeof p.calmBreakDays !== 'object') p.calmBreakDays = {};
    const today = this.getTodayKey();
    p.calmBreakDays[today] = (p.calmBreakDays[today] || 0) + 1;
    this.saveState();
  }

  recordModuleSession(moduleId, pct) {
    const p = this.getCurrentProfile();
    const st = p.moduleStats[moduleId] || { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' };
    st.sessions = (st.sessions || 0) + 1;
    if (pct > (st.bestPct || 0)) st.bestPct = pct;
    if (st.bestPct >= 80) st.confidence = 'Confident';
    else if (st.bestPct >= 40 || st.sessions >= 2) st.confidence = 'Growing';
    else st.confidence = 'Exploring';
    p.moduleStats[moduleId] = st;
    this.saveState();
    return st;
  }

  addParentNote(text) {
    const clean = String(text || '').trim();
    if (!clean) return;
    const p = this.getCurrentProfile();
    p.parentNotes.unshift({ text: clean, ts: new Date().toISOString() });
    if (p.parentNotes.length > 30) p.parentNotes.length = 30;
    this.saveState();
  }

  addCustomAacCard(label, tagalog, emoji = '⭐', group = 'needs', photo = '', audioData = '') {
    const clean = String(label || '').trim();
    if (!clean) return null;
    const p = this.getCurrentProfile();
    const card = {
      id: 'custom_' + Date.now(),
      group,
      emoji: emoji || '⭐',
      label: clean,
      tagalog: String(tagalog || '').trim(),
      photo: photo || '',
      audioData: audioData || ''
    };
    p.customAacCards.push(card);
    this.saveState();
    return card;
  }

  deleteCustomAacCard(cardId) {
    const p = this.getCurrentProfile();
    const before = p.customAacCards.length;
    p.customAacCards = p.customAacCards.filter(c => c.id !== cardId);
    if (p.customAacCards.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  addCustomRoutineStep(routineId, label, tagalog = '', emoji = '⭐') {
    const clean = String(label || '').trim();
    if (!clean || !routineId) return null;
    const p = this.getCurrentProfile();
    if (!p.customRoutineSteps) p.customRoutineSteps = { morning: [], afterschool: [], bedtime: [] };
    if (!Array.isArray(p.customRoutineSteps[routineId])) p.customRoutineSteps[routineId] = [];
    const step = {
      id: `cr_${routineId}_${Date.now()}`,
      emoji: emoji || '⭐',
      label: clean,
      tagalog: String(tagalog || '').trim(),
      custom: true
    };
    p.customRoutineSteps[routineId].push(step);
    this.saveState();
    return step;
  }

  deleteCustomRoutineStep(routineId, stepId) {
    const p = this.getCurrentProfile();
    const list = p.customRoutineSteps?.[routineId];
    if (!Array.isArray(list)) return false;
    const before = list.length;
    p.customRoutineSteps[routineId] = list.filter(s => s.id !== stepId);
    if (p.customRoutineSteps[routineId].length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  toggleRoutineStepVisibility(stepId) {
    const p = this.getCurrentProfile();
    if (!Array.isArray(p.hiddenRoutineSteps)) p.hiddenRoutineSteps = [];
    const idx = p.hiddenRoutineSteps.indexOf(stepId);
    if (idx >= 0) p.hiddenRoutineSteps.splice(idx, 1);
    else p.hiddenRoutineSteps.push(stepId);
    this.saveState();
    return !p.hiddenRoutineSteps.includes(stepId);
  }

  getEffectiveRoutineSteps(routine) {
    if (!routine) return [];
    const p = this.getCurrentProfile();
    const hidden = new Set(p.hiddenRoutineSteps || []);
    const base = (routine.steps || []).filter(s => !hidden.has(s.id));
    const custom = (p.customRoutineSteps && Array.isArray(p.customRoutineSteps[routine.id]))
      ? p.customRoutineSteps[routine.id]
      : [];
    const combined = [...base, ...custom];
    const order = p.routineStepOrder && Array.isArray(p.routineStepOrder[routine.id])
      ? p.routineStepOrder[routine.id]
      : [];
    if (!order.length) return combined;
    const rank = new Map(order.map((id, i) => [id, i]));
    return combined.sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id) : 9999;
      const rb = rank.has(b.id) ? rank.get(b.id) : 9999;
      return ra - rb;
    });
  }

  moveRoutineStep(routineId, stepId, dir, baseRoutine) {
    const p = this.getCurrentProfile();
    if (!p.routineStepOrder) p.routineStepOrder = { morning: [], afterschool: [], bedtime: [] };
    const currentSteps = this.getEffectiveRoutineSteps(baseRoutine);
    const ids = currentSteps.map(s => s.id);
    const idx = ids.indexOf(stepId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= ids.length) return false;
    [ids[idx], ids[target]] = [ids[target], ids[idx]];
    p.routineStepOrder[routineId] = ids;
    this.saveState();
    return true;
  }

  addSocialStory(title, emoji = '📖', steps = []) {
    const cleanTitle = String(title || '').trim();
    const cleanSteps = (steps || []).filter(s => s && String(s.text || '').trim());
    if (!cleanTitle || !cleanSteps.length) return null;
    const p = this.getCurrentProfile();
    if (!Array.isArray(p.socialStories)) p.socialStories = [];
    const story = {
      id: 'story_' + Date.now(),
      title: cleanTitle,
      emoji: emoji || '📖',
      steps: cleanSteps.map(s => ({ emoji: s.emoji || '⭐', text: String(s.text).trim() }))
    };
    p.socialStories.push(story);
    this.saveState();
    return story;
  }

  deleteSocialStory(storyId) {
    const p = this.getCurrentProfile();
    if (!Array.isArray(p.socialStories)) return false;
    const before = p.socialStories.length;
    p.socialStories = p.socialStories.filter(s => s.id !== storyId);
    if (p.socialStories.length !== before) {
      this.saveState();
      return true;
    }
    return false;
  }

  getLocalDateKey(input) {
    const d = input ? new Date(input) : new Date();
    if (isNaN(d.getTime())) return this.getTodayKey();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  getTodayKey() {
    return this.getLocalDateKey(new Date());
  }

  getLast7DaysSummary() {
    const p = this.getCurrentProfile();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const out = [];
    const now = new Date();
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
      const key = this.getLocalDateKey(d);
      const rLog = p.routineLogs && p.routineLogs[key];
      const routinesClaimed = rLog && rLog.claimed ? Object.values(rLog.claimed).filter(Boolean).length : 0;
      const moodsCount = (p.moodLogs || []).filter(m => m.ts && this.getLocalDateKey(m.ts) === key).length;
      const calmBreaks = (p.calmBreakDays && p.calmBreakDays[key]) ? p.calmBreakDays[key] : 0;
      out.push({ dateKey: key, dayLabel: days[d.getDay()], routinesClaimed, moodsCount, calmBreaks });
    }
    return out;
  }

  _ensureTodayRoutineLog() {
    const p = this.getCurrentProfile();
    const today = this.getTodayKey();
    if (!p.routineLogs || typeof p.routineLogs !== 'object') p.routineLogs = {};
    if (!p.routineLogs[today]) p.routineLogs[today] = { checked: {}, claimed: {} };
    return p.routineLogs[today];
  }

  toggleRoutineStep(routineId, stepId) {
    const log = this._ensureTodayRoutineLog();
    const key = `${routineId}_${stepId}`;
    log.checked[key] = !log.checked[key];
    this.saveState();
    return !!log.checked[key];
  }

  isRoutineStepChecked(routineId, stepId) {
    const p = this.getCurrentProfile();
    const log = p.routineLogs && p.routineLogs[this.getTodayKey()];
    return !!(log && log.checked && log.checked[`${routineId}_${stepId}`]);
  }

  isRoutineClaimedToday(routineId) {
    const p = this.getCurrentProfile();
    const log = p.routineLogs && p.routineLogs[this.getTodayKey()];
    return !!(log && log.claimed && log.claimed[routineId]);
  }

  claimRoutineStar(routineId) {
    if (this.isRoutineClaimedToday(routineId)) return false;
    const log = this._ensureTodayRoutineLog();
    log.claimed[routineId] = true;
    this.awardStar(1);
    return true;
  }

  exportBackupJson() {
    return JSON.stringify(this.state, null, 2);
  }

  importBackupJson(rawJson) {
    const parsed = JSON.parse(rawJson);
    if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      throw new Error('Invalid backup file format.');
    }
    parsed.profiles = parsed.profiles.map(p => this.ensureProfileSchema(p));
    if (!parsed.profiles.find(p => p.id === parsed.activeId)) {
      parsed.activeId = parsed.profiles[0].id;
    }
    this.state = parsed;
    this.saveState();
    return this.getCurrentProfile();
  }

  buildTherapistSummaryText(modulesList = []) {
    const p = this.getCurrentProfile();
    const lines = [
      `AUSOME LEARNER PH — HOME PROGRESS SUMMARY`,
      `Learner: ${p.name} ${p.avatar}`,
      `Date: ${new Date().toLocaleDateString()}`,
      `Token Board: ${p.tokenBoard.starsEarned}/${p.tokenBoard.starGoal} stars (Reward: ${p.tokenBoard.rewardName}; Redeemed: ${p.tokenBoard.totalRedeemed || 0}x)`,
      `Calm Breaks Used: ${p.calmBreaksUsed || 0}`,
      `Flexible Brain Gym: ${p.flexBrainTotalDone || 0} sessions completed (Rotational Play)`,
      `Last 7 Days: ${this.getLast7DaysSummary().map(d => `${d.dayLabel}(R:${d.routinesClaimed}/C:${d.calmBreaks})`).join(' ')}`,
      ``,
      `LEARNING AREAS (Strengths-Based):`
    ];
    modulesList.forEach(m => {
      const st = p.moduleStats[m.id] || { sessions: 0, bestPct: 0, confidence: 'Exploring' };
      lines.push(`- ${m.title}: ${st.confidence} (${st.sessions} sessions, best ${st.bestPct}%)`);
    });
    if (p.moodLogs.length) {
      lines.push('', 'RECENT MOOD CHECK-INS:');
      p.moodLogs.slice(0, 5).forEach(m => {
        lines.push(`- ${new Date(m.ts).toLocaleDateString()}: ${m.label}`);
      });
    }
    if (p.parentNotes.length) {
      lines.push('', 'PARENT OBSERVATION NOTES:');
      p.parentNotes.slice(0, 5).forEach(n => {
        lines.push(`- [${new Date(n.ts).toLocaleDateString()}] ${n.text}`);
      });
    }
    return lines.join('\n');
  }

  buildAusomePassportText() {
    const p = this.getCurrentProfile();
    const commStyle = p.aacMode === 'direct'
      ? 'Direct 1-Tap Picture Talk Board'
      : 'Sentence-Builder Picture Talk Board';
    const langLabel = p.languageMode === 'bilingual'
      ? 'Bilingual (Tagalog + English)'
      : 'English Only';
    const sensoryNotes = [
      p.sensory.theme === 'calm' ? 'Prefers Calm Low-Glare Colors' : 'Enjoys Bright Colors',
      p.sensory.reduceMotion ? 'Reduce Motion ON' : 'Animations OK',
      p.sensory.gentleSounds ? 'No loud buzzers (Gentle feedback)' : 'Standard chimes OK',
      `Voice Speed: ${p.sensory.speechRate}x`
    ].join(' • ');

    return [
      `🪪 MY AUSOME PASSPORT (Caregiver Quick Guide)`,
      `Name: ${p.name} ${p.avatar}`,
      `Communication Style: ${commStyle} (${langLabel})`,
      `Sensory Comfort: ${sensoryNotes}`,
      `What Helps Me Stay Calm: 🫧 Slow Bubble Breathing, 🎧 Quiet Space / Headphones, 💧 Water Break`,
      `What Motivates Me: ${p.tokenBoard.rewardEmoji} ${p.tokenBoard.rewardName} (Every ${p.tokenBoard.starGoal} ⭐)`,
      `Best Way to Support Me: Clear "First -> Then" steps, short ${p.sessionLength}-item chunks, and gentle patience!`
    ].join('\n');
  }

  completeFlexBrainDay(dayNum) {
    const day = Number(dayNum);
    if (!(day >= 1 && day <= 90)) return { isFirstCompletion: false, totalCompleted: 0 };
    const p = this.getCurrentProfile();
    if (!Array.isArray(p.flexBrainCompleted)) p.flexBrainCompleted = [];
    p.flexBrainTotalDone = (p.flexBrainTotalDone || 0) + 1;
    p.flexBrainCursor = (day % 90) + 1;

    const isFirstCompletion = !p.flexBrainCompleted.includes(day);
    if (isFirstCompletion) {
      p.flexBrainCompleted.push(day);
      p.flexBrainCompleted.sort((a, b) => a - b);
      if (p.flexBrainCompleted.length >= 90) {
        p.flexBrainCompleted = [];
      }
      this.awardStar(1);
    } else {
      this.saveState();
    }
    return { isFirstCompletion, totalCompleted: p.flexBrainTotalDone };
  }

  getNextFlexBrainDay() {
    const p = this.getCurrentProfile();
    const cur = Number(p.flexBrainCursor);
    return (cur >= 1 && cur <= 90) ? cur : 1;
  }

  resetCurrentChildProgress() {
    const p = this.getCurrentProfile();
    p.moduleStats = {
      feelings: { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
      social:   { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
      safety:   { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
      comm:     { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' },
      money:    { studied: false, sessions: 0, bestPct: 0, confidence: 'Exploring' }
    };
    p.flexBrainCompleted = [];
    p.flexBrainCursor = 1;
    p.flexBrainTotalDone = 0;
    p.tokenBoard.starsEarned = 0;
    p.moodLogs = [];
    p.calmBreaksUsed = 0;
    p.calmBreakDays = {};
    this.saveState();
    return p;
  }
}

const profileManager = new AusomeProfileManager();

if (typeof module !== 'undefined') {
  module.exports = { AusomeProfileManager };
}
