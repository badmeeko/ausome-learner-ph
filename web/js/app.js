// Main App Controller for Ausome Learner PH
class AusomeApp {
  constructor() {
    this.currentView = 'view-home';
    this.init();
  }

  init() {
    const p = profileManager.getCurrentProfile();
    sensoryManager.applyProfileSensory(p);
    this.bindEvents();
    this.renderHome();

    // First-time launch -> open Parent Insights Hub for initial customization!
    // Subsequent launches -> go straight to the Learner's calm homepage.
    if (!profileManager.hasCompletedSetup()) {
      parentHub.render();
      this.showView('view-parent-hub');
    }

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  bindEvents() {
    // Top Header Controls
    document.getElementById('btn-calm-corner').onclick = () => sensoryManager.openCalmCorner();
    document.getElementById('btn-calm-close').onclick = () => sensoryManager.closeCalmCorner();
    document.getElementById('btn-calm-voice').onclick = () => sensoryManager.playBreathingGuide();
    document.getElementById('btn-calm-grounding').onclick = () => sensoryManager.playGroundingGuide();

    const soundBtn = document.getElementById('btn-sound-toggle');
    soundBtn.onclick = () => {
      const m = sounds.toggleMute();
      soundBtn.textContent = m ? '🔇' : '🔊';
      const rainBtn = document.getElementById('btn-calm-rain');
      if (rainBtn && m) rainBtn.textContent = '🌧️ Soft Rain';
    };

    document.getElementById('btn-open-parent-hub').onclick = () => parentHub.openGate();
    document.getElementById('btn-gate-cancel').onclick = () => document.getElementById('parent-gate-modal').classList.remove('active');
    document.getElementById('btn-gate-submit').onclick = () => parentHub.verifyGate();
    document.getElementById('parent-gate-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') parentHub.verifyGate();
    });

    // Quick Sibling Switcher on header child pill (when 2+ profiles exist)
    document.getElementById('header-child-badge').onclick = () => {
      const all = profileManager.getAllProfiles();
      if (all.length < 2) return;
      const cur = profileManager.getCurrentProfile();
      const idx = all.findIndex(c => c.id === cur.id);
      const next = all[(idx + 1) % all.length];
      profileManager.switchProfile(next.id);
      talkBoard.strip = [];
      talkBoard.lastStripActivityMs = 0;
      talkBoard.renderStrip();
      const moodFb = document.getElementById('mood-feedback-msg');
      if (moodFb) moodFb.textContent = '';
      sounds.playClick();
      this.renderHome();
      if (this.currentView === 'view-talk') talkBoard.render();
      if (this.currentView === 'view-routines') routinesManager.render();
    };

    // Primary Navigation Tabs
    document.getElementById('nav-home').onclick = () => this.showHome();
    document.getElementById('nav-talk').onclick = () => { this.showView('view-talk'); talkBoard.render(); };
    document.getElementById('nav-routines').onclick = () => { this.showView('view-routines'); routinesManager.render(); };
    document.getElementById('nav-brain').onclick = () => { this.showView('view-flex-brain'); flexBrain.render(); };
    document.getElementById('btn-home-open-brain').onclick = () => { this.showView('view-flex-brain'); flexBrain.render(); };
    document.getElementById('btn-home-open-planb').onclick = () => flexBrain.openPlanBModal();
    document.getElementById('btn-flex-shuffle').onclick = () => flexBrain.playRandomActivity();
    document.getElementById('btn-flex-read').onclick = () => flexBrain.readCurrentActivity();
    document.getElementById('btn-flex-open-planb').onclick = () => flexBrain.openPlanBModal();
    document.getElementById('btn-flex-back-map').onclick = () => flexBrain.backToMap();
    document.getElementById('btn-plan-b-close').onclick = () => flexBrain.closePlanBModal();
    document.querySelectorAll('.flex-phase-btn').forEach(btn => {
      btn.onclick = () => flexBrain.selectPhase(btn.dataset.phase);
    });

    document.querySelectorAll('.btn-back-home').forEach(btn => {
      btn.onclick = () => {
        if (this.currentView === 'view-quiz' && learnEngine.currentIndex > 0 && learnEngine.currentIndex < learnEngine.questions.length) {
          document.getElementById('exit-quiz-modal').classList.add('active');
          return;
        }
        sounds.stopSpeaking();
        sounds.playClick();
        this.showHome();
      };
    });

    document.getElementById('btn-exit-quiz-stay').onclick = () => {
      document.getElementById('exit-quiz-modal').classList.remove('active');
    };
    document.getElementById('btn-exit-quiz-confirm').onclick = () => {
      document.getElementById('exit-quiz-modal').classList.remove('active');
      sounds.unlockPendingCallback();
      sounds.stopSpeaking();
      this.showHome();
    };
    document.getElementById('header-timer-pill').onclick = () => {
      this.showView('view-routines');
      routinesManager.render();
    };

    // Mood Check-In buttons
    document.querySelectorAll('.mood-btn').forEach(btn => {
      btn.onclick = () => {
        const mood = btn.dataset.mood;
        const label = btn.dataset.label;
        profileManager.recordMood(mood, label);
        document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        const msg = document.getElementById('mood-feedback-msg');
        if (mood === 'overwhelmed' || mood === 'tired') {
          msg.innerHTML = `💛 Thank you for sharing. Want a <b>🫧 Calm Break</b> anytime?`;
        } else {
          msg.innerHTML = `💚 Awesome! Thanks for checking in!`;
        }
        sounds.playClick();
      };
    });

    // Module Hub & Study / Quiz buttons
    document.getElementById('btn-open-study').onclick = () => learnEngine.startStudy();
    document.getElementById('btn-open-practice').onclick = () => learnEngine.startSession('practice');
    document.getElementById('btn-open-challenge').onclick = () => learnEngine.startSession('challenge');
    document.getElementById('btn-study-prev').onclick = () => learnEngine.prevStudyCard();
    document.getElementById('btn-study-next').onclick = () => learnEngine.nextStudyCard();
    document.getElementById('btn-study-start').onclick = () => learnEngine.startSession('practice');
    document.getElementById('btn-study-read').onclick = () => learnEngine.readCurrentStudyCard();
    document.getElementById('btn-quiz-read').onclick = () => learnEngine.readCurrentQuestion();
    document.getElementById('btn-quiz-hint').onclick = () => learnEngine.showHint();

    // Talk Board controls
    document.querySelectorAll('.aac-filter-btn').forEach(btn => {
      btn.onclick = () => talkBoard.setGroup(btn.dataset.group);
    });
    document.getElementById('btn-aac-speak').onclick = () => talkBoard.speakStrip();
    document.getElementById('btn-aac-undo').onclick = () => talkBoard.undoStrip();
    document.getElementById('btn-aac-clear').onclick = () => talkBoard.clearStrip();
    document.getElementById('btn-open-helper-card').onclick = () => this.openHelperCard();
    document.getElementById('btn-helper-card-close').onclick = () => document.getElementById('helper-card-modal').classList.remove('active');
    document.getElementById('btn-story-close').onclick = () => {
      sounds.stopSpeaking();
      document.getElementById('story-viewer-modal').classList.remove('active');
    };

    // Routines & Timer controls
    document.querySelectorAll('.routine-tab-btn').forEach(btn => {
      btn.onclick = () => routinesManager.selectRoutine(btn.dataset.routine);
    });
    document.getElementById('btn-routine-claim-star').onclick = () => routinesManager.completeRoutine();
    document.querySelectorAll('.timer-preset-btn').forEach(btn => {
      btn.onclick = () => routinesManager.startTransitionTimer(Number(btn.dataset.mins));
    });
    document.getElementById('btn-timer-stop').onclick = () => routinesManager.stopTransitionTimer();

    // Parent Hub actions
    document.querySelectorAll('.parent-tab-btn').forEach(btn => {
      btn.onclick = () => parentHub.switchTab(btn.dataset.ptab);
    });
    document.getElementById('btn-parent-back-child').onclick = () => parentHub.finishSetupAndLaunchHome();
    document.getElementById('btn-p-save').onclick = () => parentHub.saveProfileSettings();
    document.getElementById('btn-p-save-rewards').onclick = () => parentHub.saveProfileSettings();
    document.getElementById('btn-p-add-child').onclick = () => parentHub.addChild();
    document.getElementById('btn-p-delete-child').onclick = () => parentHub.deleteCurrentChild();
    document.getElementById('btn-p-bonus-star').onclick = () => { profileManager.awardStar(1); parentHub.render(); this.renderHome(); parentHub.flashToast('Awarded +1 Bonus Star!'); };
    document.getElementById('btn-p-redeem').onclick = () => { profileManager.redeemTokenBoard(); parentHub.render(); this.renderHome(); parentHub.flashToast('Reward redeemed & Token Board reset!'); };
    document.getElementById('btn-p-add-aac').onclick = () => parentHub.addCustomAac();
    document.getElementById('btn-p-record-aac').onclick = () => parentHub.toggleRecordAacVoice();
    document.getElementById('btn-p-preview-aac-rec').onclick = () => parentHub.previewPendingAacAudio();
    document.getElementById('btn-p-clear-aac-rec').onclick = () => parentHub.clearPendingAacAudio();
    document.getElementById('p-routine-select').onchange = () => parentHub.renderRoutineEditor();
    document.getElementById('btn-p-add-routine-step').onclick = () => parentHub.addCustomRoutineStep();
    document.getElementById('btn-p-add-story').onclick = () => parentHub.addSocialStory();
    document.querySelectorAll('.story-tpl-btn').forEach(btn => {
      btn.onclick = () => parentHub.addSocialStoryTemplate(btn.dataset.tpl);
    });
    document.getElementById('btn-gate-forgot').onclick = () => parentHub.switchGateToMathRecovery();
    document.querySelectorAll('.calm-tab-btn').forEach(btn => {
      btn.onclick = () => sensoryManager.switchCalmTab(btn.dataset.calmtab);
    });
    document.getElementById('btn-calm-rain').onclick = () => sensoryManager.toggleRain();
    document.getElementById('p-tb-photo').onchange = (e) => {
      if (e.target.files && e.target.files[0]) parentHub.setRewardPhoto(e.target.files[0]);
    };
    document.getElementById('btn-p-clear-tb-photo').onclick = () => parentHub.clearRewardPhoto();
    document.getElementById('btn-p-add-note').onclick = () => parentHub.addNote();
    document.getElementById('btn-p-copy-summary').onclick = () => parentHub.copyTherapistSummary();
    document.getElementById('btn-p-copy-passport').onclick = () => parentHub.copyAusomePassport();
    document.getElementById('btn-p-print-chart').onclick = () => parentHub.printVisualChart();
    document.getElementById('btn-p-cache-offline').onclick = () => parentHub.cacheAllVoicesOffline();
    document.getElementById('btn-p-download-backup').onclick = () => parentHub.downloadBackup();
    document.getElementById('btn-p-reset-progress').onclick = () => parentHub.resetChildProgress();
    document.getElementById('btn-p-import-backup').onclick = () => document.getElementById('p-import-file').click();
    document.getElementById('p-import-file').onchange = (e) => {
      if (e.target.files && e.target.files[0]) parentHub.handleImportBackup(e.target.files[0]);
    };
  }

  openHelperCard() {
    const p = profileManager.getCurrentProfile();
    const hc = p.helperCard || {};
    const box = document.getElementById('helper-card-content');
    if (box) {
      const comm = p.aacMode === 'direct' ? 'Uses 1-tap Picture Talk Board' : 'Uses Picture Sentence Builder';
      const phone = hc.caregiverPhone ? hc.caregiverPhone.trim() : '';
      const telHref = phone.replace(/[^+\d]/g, '');
      const phoneHtml = phone
        ? `• <a href="tel:${telHref}" style="color:var(--accent); font-weight:800;">📞 ${phone}</a>`
        : '';
      box.innerHTML = `
        <div><b>Name:</b> ${p.avatar} ${p.name}</div>
        <div><b>Communication:</b> ${comm}</div>
        <div><b>What Helps Me:</b> ${hc.calmingTip || 'Please speak softly and give me a quiet moment.'}</div>
        ${hc.caregiverName || phone ? `<div><b>Caregiver:</b> ${hc.caregiverName || 'Parent'} ${phoneHtml}</div>` : ''}
      `;
    }
    document.getElementById('helper-card-modal').classList.add('active');
  }

  showView(viewId) {
    if (this.currentView === 'view-quiz' && viewId !== 'view-quiz') {
      learnEngine.cancelAdvanceTimer();
    }
    if (this.currentView === 'view-flex-brain' && viewId !== 'view-flex-brain') {
      flexBrain.cancelTimers();
    }
    sounds.stopSpeaking();
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(viewId);
    if (target) target.classList.add('active');
    this.currentView = viewId;

    // Hide bottom nav during active study/quiz/parent views; hide Parent button when already inside Parent Hub
    const bottomNav = document.querySelector('.bottom-nav');
    if (bottomNav) {
      const hideNav = (viewId === 'view-study' || viewId === 'view-quiz' || viewId === 'view-parent-hub');
      bottomNav.classList.toggle('hidden-in-session', hideNav);
    }
    const parentBtn = document.getElementById('btn-open-parent-hub');
    if (parentBtn) {
      parentBtn.style.display = (viewId === 'view-parent-hub') ? 'none' : 'inline-block';
    }

    document.querySelectorAll('.bottom-nav-btn').forEach(b => b.classList.remove('active'));
    if (viewId === 'view-home') document.getElementById('nav-home').classList.add('active');
    if (viewId === 'view-talk') document.getElementById('nav-talk').classList.add('active');
    if (viewId === 'view-routines') document.getElementById('nav-routines').classList.add('active');
    if (viewId === 'view-flex-brain') document.getElementById('nav-brain').classList.add('active');
  }

  showHome() {
    this.renderHome();
    this.showView('view-home');
  }

  renderHome() {
    const p = profileManager.getCurrentProfile();
    sensoryManager.applyProfileSensory(p);

    const allCount = profileManager.getAllProfiles().length;
    const badgeEl = document.getElementById('header-child-badge');
    badgeEl.textContent = allCount > 1 ? `${p.avatar} ${p.name} 🔄` : `${p.avatar} ${p.name}`;
    badgeEl.title = allCount > 1 ? 'Tap to switch learner' : p.name;
    document.getElementById('home-welcome-name').textContent = `Hi, ${p.name}! ${p.avatar}`;

    const flexEl = document.getElementById('home-flex-status');
    if (flexEl) {
      const totalDone = p.flexBrainTotalDone || (Array.isArray(p.flexBrainCompleted) ? p.flexBrainCompleted.length : 0);
      const next = profileManager.getNextFlexBrainDay();
      flexEl.textContent = `Rotational Play • Next: #${next} • ${totalDone} completed`;
    }

    // Render Token Board (capped visual stars + Reward Photo + Reward Unlocked banner)
    const tb = p.tokenBoard;
    const goal = tb.starGoal || 5;
    const earned = tb.starsEarned || 0;
    const filled = Math.min(earned, goal);
    const stars = Array.from({ length: goal }, (_, i) => (i < filled ? '⭐' : '○')).join(' ');
    document.getElementById('tb-stars-row').textContent = stars;
    document.getElementById('tb-count-label').textContent = `${earned} / ${goal} Stars`;

    const tbCard = document.querySelector('.token-board-card');
    const unlockedBanner = document.getElementById('tb-unlocked-banner');
    const rewardPhotoEl = document.getElementById('tb-reward-photo');
    if (rewardPhotoEl) {
      if (tb.rewardPhoto) {
        rewardPhotoEl.src = tb.rewardPhoto;
        rewardPhotoEl.style.display = 'block';
      } else {
        rewardPhotoEl.style.display = 'none';
      }
    }
    const isUnlocked = earned >= goal;
    if (tbCard) tbCard.classList.toggle('reward-unlocked', isUnlocked);
    if (unlockedBanner) unlockedBanner.style.display = isUnlocked ? 'block' : 'none';
    document.getElementById('tb-reward-label').textContent = `${tb.rewardEmoji} Working for: ${tb.rewardName}`;

    // Restore today's latest mood highlight on Home
    const todayKey = profileManager.getTodayKey();
    const latestMood = p.moodLogs && p.moodLogs.length ? p.moodLogs[0] : null;
    const isTodayMood = latestMood && latestMood.ts && profileManager.getLocalDateKey(latestMood.ts) === todayKey;
    document.querySelectorAll('.mood-btn').forEach(btn => {
      btn.classList.toggle('selected', !!(isTodayMood && btn.dataset.mood === latestMood.mood));
    });

    // Render Learning Modules (filtered by "Today's Focus" visibleModules)
    const grid = document.getElementById('home-modules-grid');
    grid.innerHTML = '';
    const allowed = Array.isArray(p.visibleModules) && p.visibleModules.length
      ? AUSOME_DATA.modules.filter(m => p.visibleModules.includes(m.id))
      : AUSOME_DATA.modules;
    const modsToRender = allowed.length ? allowed : AUSOME_DATA.modules;

    modsToRender.forEach(mod => {
      const st = p.moduleStats[mod.id] || { sessions: 0, bestPct: 0, confidence: 'Exploring' };
      const card = document.createElement('div');
      card.className = 'module-card';
      card.style.borderLeft = `6px solid ${mod.color}`;
      card.innerHTML = `
        <div class="module-emoji">${mod.emoji}</div>
        <div class="module-info">
          <div class="module-title">${mod.title}</div>
          <div class="module-sub">${mod.subtitle}</div>
          <div class="module-meta">🌱 ${st.confidence} • ${st.sessions} sessions</div>
        </div>
        <div class="module-go">➡️</div>
      `;
      card.onclick = () => {
        sounds.playClick();
        learnEngine.openModuleHub(mod.id);
      };
      grid.appendChild(card);
    });
  }
}

const app = new AusomeApp();
