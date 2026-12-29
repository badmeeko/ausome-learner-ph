// Parent Insights Hub (Protected by 4-Digit PIN or Multiplication Gate)
// Tabbed layout: Setup & Sensory | Rewards & Talk Board | Progress & Backup
class ParentHubManager {
  constructor() {
    this.gateAnswer = 24;
    this.activeTab = 'setup';
    this.pendingAacAudio = '';
    this.mediaRecorder = null;
    this.recordTimer = null;
  }

  openGate() {
    const pin = profileManager.getParentPin();
    const qEl = document.getElementById('parent-gate-question');
    const inp = document.getElementById('parent-gate-input');
    const forgotBtn = document.getElementById('btn-gate-forgot');
    inp.value = '';
    document.getElementById('parent-gate-error').style.display = 'none';

    if (pin && pin.length === 4) {
      this.gateAnswer = pin;
      qEl.textContent = 'Enter your 4-digit Parent PIN:';
      inp.type = 'password';
      inp.placeholder = '••••';
      if (forgotBtn) forgotBtn.style.display = 'inline-block';
    } else {
      if (forgotBtn) forgotBtn.style.display = 'none';
      this._setMathGateQuestion(6 + Math.floor(Math.random() * 4), 3 + Math.floor(Math.random() * 5));
    }
    document.getElementById('parent-gate-modal').classList.add('active');
    setTimeout(() => inp.focus(), 60);
  }

  _setMathGateQuestion(a, b) {
    const qEl = document.getElementById('parent-gate-question');
    const inp = document.getElementById('parent-gate-input');
    this.gateAnswer = String(a * b);
    qEl.textContent = `Parent Check: What is ${a} × ${b}?`;
    inp.type = 'number';
    inp.placeholder = 'Type answer';
    inp.value = '';
  }

  switchGateToMathRecovery() {
    const forgotBtn = document.getElementById('btn-gate-forgot');
    if (forgotBtn) forgotBtn.style.display = 'none';
    document.getElementById('parent-gate-error').style.display = 'none';
    const a = 11 + Math.floor(Math.random() * 4);
    const b = 3 + Math.floor(Math.random() * 5);
    this._setMathGateQuestion(a, b);
    document.getElementById('parent-gate-input').focus();
  }

  verifyGate() {
    const val = document.getElementById('parent-gate-input').value.trim();
    if (val === this.gateAnswer) {
      document.getElementById('parent-gate-modal').classList.remove('active');
      this.render();
      app.showView('view-parent-hub');
    } else {
      document.getElementById('parent-gate-error').style.display = 'block';
    }
  }

  switchTab(tabName) {
    this.activeTab = tabName || 'setup';
    document.querySelectorAll('.parent-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.ptab === this.activeTab);
    });
    document.querySelectorAll('.parent-tab-panel').forEach(p => {
      p.classList.toggle('active', p.id === `parent-panel-${this.activeTab}`);
    });
  }

  render() {
    const p = profileManager.getCurrentProfile();
    const all = profileManager.getAllProfiles();

    // First-Run Setup Banner
    const setupBanner = document.getElementById('parent-setup-banner');
    if (setupBanner) {
      setupBanner.style.display = profileManager.hasCompletedSetup() ? 'none' : 'block';
    }
    const backChildBtn = document.getElementById('btn-parent-back-child');
    if (backChildBtn) {
      backChildBtn.textContent = profileManager.hasCompletedSetup()
        ? '⬅️ Back to Learner Home'
        : '✅ Finish Setup & Open Learner Home';
    }

    this.switchTab(this.activeTab);

    // Child selector chips
    const listEl = document.getElementById('parent-child-list');
    listEl.innerHTML = '';
    all.forEach(child => {
      const btn = document.createElement('button');
      btn.className = `child-chip-btn ${child.id === p.id ? 'active' : ''}`;
      btn.textContent = `${child.avatar} ${child.name}`;
      btn.onclick = () => {
        this.clearPendingAacAudio();
        profileManager.switchProfile(child.id);
        sensoryManager.applyProfileSensory(profileManager.getCurrentProfile());
        this.render();
        app.renderHome();
      };
      listEl.appendChild(btn);
    });

    // Populate Setup & Sensory fields
    document.getElementById('p-edit-name').value = p.name;
    document.getElementById('p-edit-avatar').value = p.avatar;
    document.getElementById('p-edit-lang').value = p.languageMode;
    document.getElementById('p-edit-session-len').value = String(p.sessionLength);
    document.getElementById('p-edit-mastery').value = String(p.masteryTarget);
    document.getElementById('p-edit-aac-mode').value = p.aacMode || 'builder';
    document.getElementById('p-edit-manual-next').checked = !!p.manualNext;

    document.getElementById('p-sens-theme').value = p.sensory.theme;
    document.getElementById('p-sens-rate').value = String(p.sensory.speechRate);
    document.getElementById('p-sens-motion').checked = !!p.sensory.reduceMotion;
    document.getElementById('p-sens-gentle').checked = p.sensory.gentleSounds !== false;
    document.getElementById('p-sens-voice').checked = p.sensory.voiceEnabled !== false;
    document.getElementById('p-sens-sfx').checked = p.sensory.sfxEnabled !== false;
    document.getElementById('p-sens-focus').checked = !!p.sensory.focusMode;
    document.getElementById('p-sens-large-text').checked = !!p.sensory.largeText;
    document.getElementById('p-sens-autoread').checked = p.sensory.autoRead !== false;
    document.getElementById('p-helper-name').value = (p.helperCard && p.helperCard.caregiverName) || '';
    document.getElementById('p-helper-phone').value = (p.helperCard && p.helperCard.caregiverPhone) || '';
    document.getElementById('p-helper-tip').value = (p.helperCard && p.helperCard.calmingTip) || 'Please speak softly and give me a quiet moment.';
    document.getElementById('p-parent-pin').value = profileManager.getParentPin();

    // Today's Focus visible modules checkboxes
    const visContainer = document.getElementById('p-visible-modules');
    if (visContainer) {
      const vis = Array.isArray(p.visibleModules) ? p.visibleModules : AUSOME_DATA.modules.map(m => m.id);
      visContainer.innerHTML = AUSOME_DATA.modules.map(m => `
        <label><input type="checkbox" class="p-vis-mod-chk" value="${m.id}" ${vis.includes(m.id) ? 'checked' : ''}> ${m.emoji} ${m.title}</label>
      `).join('');
    }

    // Token Board
    document.getElementById('p-tb-reward').value = p.tokenBoard.rewardName;
    document.getElementById('p-tb-emoji').value = p.tokenBoard.rewardEmoji;
    document.getElementById('p-tb-goal').value = String(p.tokenBoard.starGoal);
    document.getElementById('p-tb-status').textContent = `Current Stars: ${p.tokenBoard.starsEarned} / ${p.tokenBoard.starGoal} ⭐ (Redeemed ${p.tokenBoard.totalRedeemed || 0} times)`;
    const tbPrev = document.getElementById('p-tb-photo-preview');
    if (tbPrev) {
      if (p.tokenBoard.rewardPhoto) {
        tbPrev.src = p.tokenBoard.rewardPhoto;
        tbPrev.style.display = 'inline-block';
      } else {
        tbPrev.style.display = 'none';
      }
    }

    // Custom Talk Board cards list (with Delete button!)
    const customListEl = document.getElementById('parent-custom-aac-list');
    if (customListEl) {
      if (!p.customAacCards || !p.customAacCards.length) {
        customListEl.innerHTML = '<div class="note-muted">No custom cards added yet.</div>';
      } else {
        customListEl.innerHTML = '';
        p.customAacCards.forEach(c => {
          const row = document.createElement('div');
          row.className = 'insight-row';
          const voiceBadge = c.audioData ? ' <span title="Parent voice recorded">🎙️</span>' : '';
          row.innerHTML = `<span>${c.photo ? `<img src="${c.photo}" class="mini-thumb" alt="">` : c.emoji} <b>${c.label}</b> ${c.tagalog ? `(${c.tagalog})` : ''}${voiceBadge}</span>`;
          const actions = document.createElement('span');
          actions.style.display = 'inline-flex';
          actions.style.gap = '6px';

          const testBtn = document.createElement('button');
          testBtn.className = 'btn-secondary';
          testBtn.style.padding = '4px 10px';
          testBtn.style.fontSize = '12px';
          testBtn.textContent = '🔊 Test';
          testBtn.onclick = () => talkBoard.speakCard(c);

          const del = document.createElement('button');
          del.className = 'btn-secondary';
          del.style.padding = '4px 10px';
          del.style.fontSize = '12px';
          del.textContent = '🗑️ Remove';
          del.onclick = () => {
            profileManager.deleteCustomAacCard(c.id);
            this.render();
            this.flashToast(`Removed "${c.label}"`);
          };
          actions.appendChild(testBtn);
          actions.appendChild(del);
          row.appendChild(actions);
          customListEl.appendChild(row);
        });
      }
    }

    // Caregiver Snapshot + 7-Day Consistency Strip + Strengths-based insights
    const totalSessions = AUSOME_DATA.modules.reduce((acc, m) => acc + ((p.moduleStats[m.id] && p.moduleStats[m.id].sessions) || 0), 0);
    const snapEl = document.getElementById('parent-caregiver-snapshot');
    if (snapEl) {
      const topMood = p.moodLogs.length ? p.moodLogs[0].label : 'None yet';
      const flexTotal = p.flexBrainTotalDone || (Array.isArray(p.flexBrainCompleted) ? p.flexBrainCompleted.length : 0);
      snapEl.innerHTML = `<b>📅 Caregiver Snapshot:</b> ${totalSessions} sessions • 🧠 Brain Gym: ${flexTotal} sessions • Mood: ${topMood} • Calm Breaks: ${p.calmBreaksUsed || 0}`;
    }
    const weekEl = document.getElementById('parent-week-strip');
    if (weekEl) {
      const days = profileManager.getLast7DaysSummary();
      weekEl.innerHTML = days.map(d => `
        <div class="week-day-col" title="${d.dateKey}">
          <b>${d.dayLabel}</b>
          <div>${d.routinesClaimed > 0 ? '⭐' : '○'} ${d.calmBreaks > 0 ? `🫧${d.calmBreaks}` : ''}</div>
        </div>
      `).join('');
    }

    // Strengths-based insights
    const insightsEl = document.getElementById('parent-insights-list');
    insightsEl.innerHTML = AUSOME_DATA.modules.map(m => {
      const st = p.moduleStats[m.id] || { sessions: 0, bestPct: 0, confidence: 'Exploring' };
      return `<div class="insight-row"><span>${m.emoji} <b>${m.title}</b></span><span><b>${st.confidence}</b> (${st.sessions} sessions • best ${st.bestPct}%)</span></div>`;
    }).join('') + `<div class="insight-row"><span>🫧 <b>Calm Breaks Used</b></span><span><b>${p.calmBreaksUsed || 0}</b></span></div>`;

    // Mood logs
    const moodEl = document.getElementById('parent-mood-list');
    moodEl.innerHTML = p.moodLogs.length
      ? p.moodLogs.slice(0, 6).map(m => `<div class="note-item">${m.label} — <small>${new Date(m.ts).toLocaleString()}</small></div>`).join('')
      : '<div style="color:#64748b;font-size:13px;">No mood check-ins recorded yet.</div>';

    // Parent notes
    const notesEl = document.getElementById('parent-notes-list');
    notesEl.innerHTML = p.parentNotes.length
      ? p.parentNotes.slice(0, 6).map(n => `<div class="note-item">📝 ${n.text} <small>(${new Date(n.ts).toLocaleDateString()})</small></div>`).join('')
      : '<div style="color:#64748b;font-size:13px;">Add observations like "Focused well after nap" or "Enjoyed coin matching".</div>';

    const delBtn = document.getElementById('btn-p-delete-child');
    if (delBtn) delBtn.style.display = all.length > 1 ? 'inline-block' : 'none';
    this.renderRoutineEditor();
    this.renderSocialStoriesEditor();
    const scriptsEl = document.getElementById('parent-scripts-list');
    if (scriptsEl && typeof FLEX_BRAIN_DATA !== 'undefined') {
      scriptsEl.innerHTML = FLEX_BRAIN_DATA.parentScripts.map(sc => `
        <div class="script-card">
          <div><b>${sc.situation}</b></div>
          <div style="margin:4px 0; color:#0f766e; font-weight:700;">${sc.sayThis}</div>
          <div class="note-muted">${sc.whyItWorks}</div>
        </div>
      `).join('');
    }
  }

  saveProfileSettings(silent = false) {
    const checkedMods = Array.from(document.querySelectorAll('.p-vis-mod-chk:checked')).map(el => el.value);
    profileManager.setParentPin(document.getElementById('p-parent-pin').value);
    profileManager.updateCurrentProfile({
      name: document.getElementById('p-edit-name').value,
      avatar: document.getElementById('p-edit-avatar').value,
      languageMode: document.getElementById('p-edit-lang').value,
      sessionLength: Number(document.getElementById('p-edit-session-len').value),
      masteryTarget: Number(document.getElementById('p-edit-mastery').value),
      aacMode: document.getElementById('p-edit-aac-mode').value,
      manualNext: document.getElementById('p-edit-manual-next').checked,
      visibleModules: checkedMods.length ? checkedMods : AUSOME_DATA.modules.map(m => m.id),
      sensory: {
        theme: document.getElementById('p-sens-theme').value,
        speechRate: Number(document.getElementById('p-sens-rate').value),
        reduceMotion: document.getElementById('p-sens-motion').checked,
        gentleSounds: document.getElementById('p-sens-gentle').checked,
        voiceEnabled: document.getElementById('p-sens-voice').checked,
        sfxEnabled: document.getElementById('p-sens-sfx').checked,
        focusMode: document.getElementById('p-sens-focus').checked,
        largeText: document.getElementById('p-sens-large-text').checked,
        autoRead: document.getElementById('p-sens-autoread').checked
      },
      helperCard: {
        caregiverName: document.getElementById('p-helper-name').value.trim(),
        caregiverPhone: document.getElementById('p-helper-phone').value.trim(),
        calmingTip: document.getElementById('p-helper-tip').value.trim() || 'Please speak softly and give me a quiet moment.'
      },
      tokenBoard: {
        rewardName: document.getElementById('p-tb-reward').value.trim() || 'Favorite Play Time',
        rewardEmoji: document.getElementById('p-tb-emoji').value || '🎁',
        starGoal: Number(document.getElementById('p-tb-goal').value) || 5
      }
    });
    sensoryManager.applyProfileSensory(profileManager.getCurrentProfile());
    app.renderHome();
    if (!silent) {
      this.render();
      this.flashToast('Saved child settings!');
    }
  }

  finishSetupAndLaunchHome() {
    this.saveProfileSettings(true);
    profileManager.completeSetup();
    app.showHome();
  }

  resetChildProgress() {
    const p = profileManager.getCurrentProfile();
    if (!confirm(`Reset learning progress, Brain Gym cycle, and stars for ${p.name}? (Custom AAC cards, routines, and stories will be kept.)`)) {
      return;
    }
    profileManager.resetCurrentChildProgress();
    this.render();
    app.renderHome();
    this.flashToast(`Progress reset for ${p.name}.`);
  }

  addChild() {
    const name = document.getElementById('p-new-child-name').value.trim();
    const avatar = document.getElementById('p-new-child-avatar').value || '🦋';
    if (!name) return;
    profileManager.addProfile(name, avatar);
    document.getElementById('p-new-child-name').value = '';
    sensoryManager.applyProfileSensory(profileManager.getCurrentProfile());
    this.render();
    app.renderHome();
    this.flashToast(`Added ${name}!`);
  }

  deleteCurrentChild() {
    const p = profileManager.getCurrentProfile();
    if (profileManager.deleteProfile(p.id)) {
      sensoryManager.applyProfileSensory(profileManager.getCurrentProfile());
      this.render();
      app.renderHome();
    }
  }

  resizeImageFile(file, maxDim = 140) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async setRewardPhoto(file) {
    if (!file) return;
    const dataUrl = await this.resizeImageFile(file, 160);
    profileManager.updateCurrentProfile({ tokenBoard: { rewardPhoto: dataUrl } });
    this.render();
    app.renderHome();
    this.flashToast('Reward photo updated!');
  }

  clearRewardPhoto() {
    profileManager.updateCurrentProfile({ tokenBoard: { rewardPhoto: '' } });
    this.render();
    app.renderHome();
    this.flashToast('Reward photo cleared.');
  }

  _showPendingAudioControls(show) {
    const prevBtn = document.getElementById('btn-p-preview-aac-rec');
    const clrBtn = document.getElementById('btn-p-clear-aac-rec');
    if (prevBtn) prevBtn.style.display = show ? 'inline-block' : 'none';
    if (clrBtn) clrBtn.style.display = show ? 'inline-block' : 'none';
  }

  clearPendingAacAudio() {
    this.pendingAacAudio = '';
    this.nativeRecording = false;
    const recBtn = document.getElementById('btn-p-record-aac');
    const recStatus = document.getElementById('p-aac-rec-status');
    if (recBtn) recBtn.textContent = '🎙️ Record Voice (3s)';
    if (recStatus) recStatus.textContent = '';
    this._showPendingAudioControls(false);
  }

  previewPendingAacAudio() {
    if (this.pendingAacAudio) {
      sounds.playDataUrl(this.pendingAacAudio);
    }
  }

  async toggleRecordAacVoice() {
    const btn = document.getElementById('btn-p-record-aac');
    const status = document.getElementById('p-aac-rec-status');

    // Option A: Native Android MediaRecorder bridge (works 100% offline in APK)
    if (window.AndroidRecorder && typeof window.AndroidRecorder.startRecording === 'function') {
      if (this.nativeRecording) {
        window.AndroidRecorder.stopRecording();
        return;
      }
      window.onNativeAudioRecorded = (dataUrl, errMsg) => {
        this.nativeRecording = false;
        if (errMsg) {
          if (btn) btn.textContent = '🎙️ Record Voice (3s)';
          if (status) status.textContent = errMsg;
          return;
        }
        if (dataUrl) {
          this.pendingAacAudio = dataUrl;
          if (btn) btn.textContent = '🎙️ Re-record (3s)';
          if (status) status.textContent = '✅ Parent voice recorded! Preview or tap Add Card to save.';
          this._showPendingAudioControls(true);
        }
      };
      this.nativeRecording = true;
      if (btn) btn.textContent = '⏹️ Stop Recording';
      if (status) status.textContent = '🔴 Recording (up to 3.5s)... Speak clearly now!';
      window.AndroidRecorder.startRecording();
      return;
    }

    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (status) status.textContent = 'Microphone recording is not supported in this browser.';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const rec = new MediaRecorder(stream);
      this.mediaRecorder = rec;
      rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
      rec.onstop = () => {
        if (this.recordTimer) { clearTimeout(this.recordTimer); this.recordTimer = null; }
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          this.pendingAacAudio = reader.result || '';
          if (btn) btn.textContent = '🎙️ Re-record (3s)';
          if (status) status.textContent = '✅ Parent voice recorded! Preview or tap Add Card to save.';
          this._showPendingAudioControls(true);
        };
        reader.readAsDataURL(blob);
      };
      rec.start();
      if (btn) btn.textContent = '⏹️ Stop Recording';
      if (status) status.textContent = '🔴 Recording (up to 3.5s)... Speak clearly now!';
      this.recordTimer = setTimeout(() => {
        if (rec.state === 'recording') rec.stop();
      }, 3500);
    } catch (e) {
      if (status) status.textContent = 'Microphone permission denied or unavailable.';
    }
  }

  async addCustomAac() {
    const group = (document.getElementById('p-aac-group') && document.getElementById('p-aac-group').value) || 'needs';
    const label = document.getElementById('p-aac-en').value.trim();
    const tagalog = document.getElementById('p-aac-tl').value.trim();
    const emoji = document.getElementById('p-aac-emoji').value.trim() || '⭐';
    const photoInput = document.getElementById('p-aac-photo');
    if (!label) return;
    let photo = '';
    if (photoInput && photoInput.files && photoInput.files[0]) {
      photo = await this.resizeImageFile(photoInput.files[0], 140);
      photoInput.value = '';
    }
    profileManager.addCustomAacCard(label, tagalog, emoji, group, photo, this.pendingAacAudio);
    this.clearPendingAacAudio();
    document.getElementById('p-aac-en').value = '';
    document.getElementById('p-aac-tl').value = '';
    this.render();
    this.flashToast(`Added Talk Board card: ${label}`);
  }

  renderRoutineEditor() {
    const sel = document.getElementById('p-routine-select');
    const listEl = document.getElementById('parent-routine-steps-list');
    if (!sel || !listEl) return;
    const routineId = sel.value || 'morning';
    const routine = AUSOME_DATA.routines.find(r => r.id === routineId) || AUSOME_DATA.routines[0];
    const p = profileManager.getCurrentProfile();
    const hidden = new Set(p.hiddenRoutineSteps || []);
    const activeSteps = profileManager.getEffectiveRoutineSteps(routine);

    listEl.innerHTML = '';
    activeSteps.forEach((step, idx) => {
      const row = document.createElement('div');
      row.className = 'routine-step-edit-row';
      const titleText = step.title || step.label;
      row.innerHTML = `<span>${step.emoji} <b>${titleText}</b>${step.custom ? ' <small>(Custom)</small>' : ''}</span>`;
      const btns = document.createElement('span');
      btns.style.display = 'inline-flex';
      btns.style.gap = '4px';

      const upBtn = document.createElement('button');
      upBtn.className = 'btn-secondary';
      upBtn.style.padding = '4px 8px';
      upBtn.style.fontSize = '12px';
      upBtn.textContent = '↑';
      upBtn.disabled = idx === 0;
      upBtn.onclick = () => {
        profileManager.moveRoutineStep(routine.id, step.id, -1, routine);
        this.renderRoutineEditor();
      };

      const downBtn = document.createElement('button');
      downBtn.className = 'btn-secondary';
      downBtn.style.padding = '4px 8px';
      downBtn.style.fontSize = '12px';
      downBtn.textContent = '↓';
      downBtn.disabled = idx === activeSteps.length - 1;
      downBtn.onclick = () => {
        profileManager.moveRoutineStep(routine.id, step.id, 1, routine);
        this.renderRoutineEditor();
      };

      const actBtn = document.createElement('button');
      actBtn.className = 'btn-secondary';
      actBtn.style.padding = '4px 10px';
      actBtn.style.fontSize = '12px';
      if (step.custom) {
        actBtn.textContent = '🗑️';
        actBtn.onclick = () => {
          profileManager.deleteCustomRoutineStep(routine.id, step.id);
          this.renderRoutineEditor();
          this.flashToast(`Removed routine step "${titleText}"`);
        };
      } else {
        actBtn.textContent = '🙈 Hide';
        actBtn.onclick = () => {
          profileManager.toggleRoutineStepVisibility(step.id);
          this.renderRoutineEditor();
        };
      }

      btns.appendChild(upBtn);
      btns.appendChild(downBtn);
      btns.appendChild(actBtn);
      row.appendChild(btns);
      listEl.appendChild(row);
    });

    (routine.steps || []).filter(s => hidden.has(s.id)).forEach(step => {
      const row = document.createElement('div');
      row.className = 'routine-step-edit-row';
      row.style.opacity = '0.65';
      row.innerHTML = `<span>${step.emoji} <b>${step.title}</b> <small>(Hidden)</small></span>`;
      const showBtn = document.createElement('button');
      showBtn.className = 'btn-secondary';
      showBtn.style.padding = '4px 10px';
      showBtn.style.fontSize = '12px';
      showBtn.textContent = '👁️ Show';
      showBtn.onclick = () => {
        profileManager.toggleRoutineStepVisibility(step.id);
        this.renderRoutineEditor();
      };
      row.appendChild(showBtn);
      listEl.appendChild(row);
    });
  }

  renderSocialStoriesEditor() {
    const listEl = document.getElementById('parent-stories-list');
    if (!listEl) return;
    const p = profileManager.getCurrentProfile();
    const stories = p.socialStories || [];
    if (!stories.length) {
      listEl.innerHTML = '<div class="note-muted">No social stories added yet.</div>';
      return;
    }
    listEl.innerHTML = '';
    stories.forEach(s => {
      const row = document.createElement('div');
      row.className = 'routine-step-edit-row';
      row.innerHTML = `<span>${s.emoji || '📖'} <b>${s.title}</b> (${(s.steps || []).length} steps)</span>`;
      const del = document.createElement('button');
      del.className = 'btn-secondary';
      del.style.padding = '4px 10px';
      del.style.fontSize = '12px';
      del.textContent = '🗑️ Remove';
      del.onclick = () => {
        profileManager.deleteSocialStory(s.id);
        this.renderSocialStoriesEditor();
        this.flashToast(`Removed story "${s.title}"`);
      };
      row.appendChild(del);
      listEl.appendChild(row);
    });
  }

  addSocialStory() {
    const title = document.getElementById('p-story-title').value.trim();
    const s1 = document.getElementById('p-story-s1').value.trim();
    const s2 = document.getElementById('p-story-s2').value.trim();
    const s3 = document.getElementById('p-story-s3').value.trim();
    const steps = [
      s1 ? { emoji: '1️⃣', text: s1 } : null,
      s2 ? { emoji: '2️⃣', text: s2 } : null,
      s3 ? { emoji: '3️⃣', text: s3 } : null
    ].filter(Boolean);
    if (!title || !steps.length) return;
    profileManager.addSocialStory(title, '📖', steps);
    document.getElementById('p-story-title').value = '';
    document.getElementById('p-story-s1').value = '';
    document.getElementById('p-story-s2').value = '';
    document.getElementById('p-story-s3').value = '';
    this.renderSocialStoriesEditor();
    this.flashToast(`Added Social Story: ${title}`);
  }

  addSocialStoryTemplate(key) {
    const templates = {
      haircut: {
        title: 'Haircut Day',
        emoji: '✂️',
        steps: [
          { emoji: '1️⃣', text: 'First we sit calmly in the chair with headphones if needed.' },
          { emoji: '2️⃣', text: 'Next the barber snips gently while I count to 10.' },
          { emoji: '3️⃣', text: 'Then we are all done and get my favorite treat!' }
        ]
      },
      dentist: {
        title: 'Dentist Visit',
        emoji: '🦷',
        steps: [
          { emoji: '1️⃣', text: 'First we wait calmly in the clinic chair.' },
          { emoji: '2️⃣', text: 'Next I open wide so the dentist can count my teeth.' },
          { emoji: '3️⃣', text: 'Then we go home and rest!' }
        ]
      },
      mall: {
        title: 'Going to a Noisy Mall',
        emoji: '🛍️',
        steps: [
          { emoji: '1️⃣', text: 'First I can wear my quiet headphones or hold Mom/Dad hand.' },
          { emoji: '2️⃣', text: 'If it feels too loud, I can tap Calm Break anytime.' },
          { emoji: '3️⃣', text: 'Then we finish our errands and head home calmly.' }
        ]
      },
      brownout: {
        title: 'When Lights Go Out (Brownout)',
        emoji: '⚡',
        steps: [
          { emoji: '1️⃣', text: 'Sometimes the lights turn off, and that is okay.' },
          { emoji: '2️⃣', text: 'We turn on our flashlight and stay together with family.' },
          { emoji: '3️⃣', text: 'We take slow breaths until the lights come back on!' }
        ]
      }
    };
    const tpl = templates[key];
    if (!tpl) return;
    profileManager.addSocialStory(tpl.title, tpl.emoji, tpl.steps);
    this.renderSocialStoriesEditor();
    this.flashToast(`Added template story: ${tpl.title}`);
  }

  addCustomRoutineStep() {
    const routineId = document.getElementById('p-routine-select').value || 'morning';
    const emoji = document.getElementById('p-routine-step-emoji').value.trim() || '⭐';
    const label = document.getElementById('p-routine-step-label').value.trim();
    const tlInp = document.getElementById('p-routine-step-tl');
    const tagalog = tlInp ? tlInp.value.trim() : '';
    if (!label) return;
    profileManager.addCustomRoutineStep(routineId, label, tagalog, emoji);
    document.getElementById('p-routine-step-label').value = '';
    if (tlInp) tlInp.value = '';
    this.renderRoutineEditor();
    this.flashToast(`Added step "${label}"!`);
  }

  addNote() {
    const inp = document.getElementById('p-note-input');
    if (!inp.value.trim()) return;
    profileManager.addParentNote(inp.value);
    inp.value = '';
    this.render();
  }

  copyTherapistSummary() {
    const txt = profileManager.buildTherapistSummaryText(AUSOME_DATA.modules);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => this.flashToast('Progress summary copied! Ready to paste into Messenger/Viber.'));
    } else {
      prompt('Copy this progress summary:', txt);
    }
  }

  copyAusomePassport() {
    const txt = profileManager.buildAusomePassportText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => this.flashToast('My Ausome Passport copied! Share with teachers, family, or clinics.'));
    } else {
      prompt('Copy My Ausome Passport:', txt);
    }
  }

  printVisualChart() {
    const p = profileManager.getCurrentProfile();
    const tb = p.tokenBoard;
    const stars = Array.from({ length: tb.starGoal }, (_, i) => (i < tb.starsEarned ? '⭐' : '☆')).join(' ');
    const routineBlocks = AUSOME_DATA.routines.map(r => {
      const steps = profileManager.getEffectiveRoutineSteps(r);
      const items = steps.map(s => `<li>⬜ ${s.emoji} ${s.title || s.label}</li>`).join('');
      return `<div style="border:2px solid #cbd5e1;border-radius:12px;padding:12px;margin-bottom:10px;">
        <h3 style="margin:0 0 8px;">${r.emoji} ${r.title}</h3><ul style="list-style:none;padding:0;margin:0;line-height:1.7;">${items}</ul>
      </div>`;
    }).join('');
    const htmlDoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${p.name} - Visual Chart</title>
      <style>body{font-family:Segoe UI,sans-serif;padding:24px;color:#1e293b;max-width:760px;margin:auto;}h1{color:#0f766e;}</style></head><body>
      <h1>${p.avatar} ${p.name}'s Daily Visual Chart</h1>
      <div style="border:2px solid #fbbf24;background:#fffbeb;border-radius:12px;padding:14px;margin-bottom:16px;">
        <b>FIRST:</b> ${stars} &nbsp; ➡️ &nbsp; <b>THEN:</b> ${tb.rewardEmoji} ${tb.rewardName}
      </div>
      ${routineBlocks}
      <p style="font-size:12px;color:#64748b;margin-top:16px;">Generated offline by Ausome Learner PH</p>
      <script>window.onload=function(){try{window.print();}catch(e){}};</script></body></html>`;
    const win = window.open('', '_blank', 'width=800,height=900');
    if (win) {
      win.document.write(htmlDoc);
      win.document.close();
      return;
    }
    const blob = new Blob([htmlDoc], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ausome-visual-chart-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
    this.flashToast('Visual Chart saved! Open it anytime to print or share.');
  }

  async cacheAllVoicesOffline() {
    const statusEl = document.getElementById('p-offline-cache-status');
    if (!('caches' in window) || location.protocol === 'file:') {
      if (statusEl) statusEl.textContent = '✅ All 546 voices are already built into this offline Android APK!';
      return;
    }
    const manifest = (typeof VOICE_MANIFEST !== 'undefined') ? VOICE_MANIFEST : {};
    const urls = Array.from(new Set(Object.values(manifest)));
    if (!urls.length) {
      if (statusEl) statusEl.textContent = 'No voice clips found to cache.';
      return;
    }
    try {
      const cache = await caches.open('ausome-learner-ph-v1');
      let done = 0;
      const batchSize = 15;
      for (let i = 0; i < urls.length; i += batchSize) {
        const batch = urls.slice(i, i + batchSize);
        await Promise.all(batch.map(async (u) => {
          const hit = await cache.match(u);
          if (!hit) {
            const res = await fetch(u);
            if (res && res.ok) await cache.put(u, res);
          }
          done++;
        }));
        if (statusEl) statusEl.textContent = `⏳ Caching offline voices: ${done} / ${urls.length}...`;
      }
      if (statusEl) statusEl.textContent = `✅ All ${urls.length} voices cached! Ready for Airplane Mode on iPhone & iPad!`;
      this.flashToast(`Cached ${urls.length} offline voices!`);
    } catch (e) {
      if (statusEl) statusEl.textContent = 'Could not finish caching — please check your connection and try again.';
    }
  }

  downloadBackup() {
    const blob = new Blob([profileManager.exportBackupJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ausome-learner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  handleImportBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        profileManager.importBackupJson(e.target.result);
        sensoryManager.applyProfileSensory(profileManager.getCurrentProfile());
        this.render();
        app.renderHome();
        this.flashToast('Backup restored successfully!');
      } catch (err) {
        alert('Could not restore backup: invalid file format.');
      }
    };
    reader.readAsText(file);
  }

  flashToast(msg) {
    const t = document.getElementById('parent-toast');
    if (!t) return;
    t.textContent = `✅ ${msg}`;
    t.style.display = 'block';
    setTimeout(() => { t.style.display = 'none'; }, 2800);
  }
}

const parentHub = new ParentHubManager();
