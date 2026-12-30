// Ausome Learner PH — 90-Day Flexible Brain Gym & One-Tap Plan A -> Plan B Engine
class FlexBrainManager {
  constructor() {
    this.activePhase = 1;
    this.activeDayObj = null;
    this.trafficTimer = null;
    this.trafficIndex = 0;
    this.breathCount = 0;
    this.planBBreathed = false;
  }

  cancelTimers() {
    if (this.trafficTimer) {
      clearTimeout(this.trafficTimer);
      this.trafficTimer = null;
    }
  }

  selectPhase(phaseId) {
    this.activePhase = Number(phaseId) || 1;
    sounds.playClick();
    this.render();
  }

  backToMap() {
    this.cancelTimers();
    sounds.stopSpeaking();
    const mapWrap = document.getElementById('flex-map-wrap');
    const stage = document.getElementById('flex-stage-card');
    if (mapWrap) mapWrap.style.display = 'block';
    if (stage) stage.style.display = 'none';
    this.render();
  }

  render() {
    const p = profileManager.getCurrentProfile();
    const completed = new Set(Array.isArray(p.flexBrainCompleted) ? p.flexBrainCompleted : []);
    const nextDay = profileManager.getNextFlexBrainDay();
    if (!this._phaseInitialized) {
      this._phaseInitialized = true;
      this.activePhase = nextDay <= 30 ? 1 : (nextDay <= 60 ? 2 : 3);
    }

    const mapWrap = document.getElementById('flex-map-wrap');
    const stage = document.getElementById('flex-stage-card');
    if (mapWrap) mapWrap.style.display = 'block';
    if (stage) stage.style.display = 'none';

    const doneCount = completed.size;
    const totalDone = p.flexBrainTotalDone || doneCount;
    const lbl = document.getElementById('flex-progress-label');
    const bar = document.getElementById('flex-progress-bar');
    const playBtn = document.getElementById('btn-flex-play-today');
    if (lbl) lbl.textContent = `Rotational Cycle: ${doneCount} / 90 • Total Sessions: ${totalDone}`;
    if (bar) bar.style.width = `${Math.round((doneCount / 90) * 100)}%`;
    if (playBtn) {
      playBtn.textContent = `▶️ Play Next Activity (#${nextDay})`;
      playBtn.onclick = () => this.openDay(nextDay);
    }

    document.querySelectorAll('.flex-phase-btn').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.phase) === this.activePhase);
    });

    const phaseMeta = FLEX_BRAIN_DATA.phases.find(ph => ph.id === this.activePhase) || FLEX_BRAIN_DATA.phases[0];
    const phaseNote = document.getElementById('flex-phase-note');
    if (phaseNote) phaseNote.textContent = phaseMeta.subtitle.replace(/^Days \d+–\d+:\s*/i, '');

    const grid = document.getElementById('flex-days-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const phaseDays = FLEX_BRAIN_DATA.days.filter(d => d.phase === this.activePhase);
    phaseDays.forEach(d => {
      const isDone = completed.has(d.day);
      const isNext = d.day === nextDay && !isDone;
      const isMilestone = FLEX_BRAIN_DATA.milestones.includes(d.day);
      const tile = document.createElement('button');
      tile.className = `flex-day-tile ${isDone ? 'done' : ''} ${isNext ? 'next' : ''} ${isMilestone ? 'milestone' : ''}`.trim();
      const icon = isDone ? '✅' : (isNext ? '👉' : (isMilestone ? '🏆' : d.emoji));
      tile.innerHTML = `<div class="flex-day-num">#${d.day}</div><div class="flex-day-icon">${icon}</div>`;
      tile.title = `Activity #${d.day}: ${d.title}`;
      tile.onclick = () => this.openDay(d.day);
      grid.appendChild(tile);
    });
  }

  playRandomActivity() {
    const p = profileManager.getCurrentProfile();
    const completed = new Set(Array.isArray(p.flexBrainCompleted) ? p.flexBrainCompleted : []);
    const remaining = FLEX_BRAIN_DATA.days.filter(d => !completed.has(d.day));
    const pool = remaining.length ? remaining : FLEX_BRAIN_DATA.days;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    this.openDay(pick.day);
  }

  _activityClipId(day) {
    const p = profileManager.getCurrentProfile();
    return p.languageMode === 'bilingual' ? `flex_${day.day}_q` : `flex_en_${day.day}_q`;
  }

  readCurrentActivity() {
    if (!this.activeDayObj) return;
    const d = this.activeDayObj;
    const p = profileManager.getCurrentProfile();
    const fallback = (p.languageMode === 'bilingual' && d.tagalogHelper)
      ? `${d.title}. ${d.prompt} ${d.tagalogHelper}`
      : `${d.title}. ${d.prompt}`;
    sounds.playVoiceClip(this._activityClipId(d), fallback);
  }

  openDay(dayNum) {
    this.cancelTimers();
    const day = FLEX_BRAIN_DATA.days.find(d => d.day === Number(dayNum)) || FLEX_BRAIN_DATA.days[0];
    this.activeDayObj = day;

    const mapWrap = document.getElementById('flex-map-wrap');
    const stage = document.getElementById('flex-stage-card');
    if (mapWrap) mapWrap.style.display = 'none';
    if (stage) stage.style.display = 'block';

    const typeNames = { planb: '🔄 Pick Plan B', traffic: '🚦 Stop & Switch', breath: '🌬️ Breath Reset' };
    document.getElementById('flex-stage-badge').textContent = `Activity #${day.day} • ${typeNames[day.type] || 'Brain Gym'}`;
    document.getElementById('flex-stage-title').textContent = `${day.emoji} ${day.title}`;

    if (day.type === 'planb') this.renderPlanB(day);
    else if (day.type === 'traffic') this.renderTraffic(day);
    else this.renderBreath(day);
  }

  renderPlanB(day) {
    const p = profileManager.getCurrentProfile();
    this.planBBreathed = false;
    const body = document.getElementById('flex-stage-body');
    const tlLine = (p.languageMode === 'bilingual' && day.tagalogHelper)
      ? `<div class="english-helper-pill">🇵🇭 ${day.tagalogHelper}</div>`
      : '';
    const imgHtml = day.image
      ? `<img src="${day.image}" class="flex-scene-img" alt="${day.title}">`
      : '';

    body.innerHTML = `
      ${imgHtml}
      <p class="quiz-prompt" style="margin-top:6px;">${day.prompt}</p>
      ${tlLine}
      <div id="flex-planb-breath-box" style="margin:12px 0;">
        <button id="btn-flex-take-breath" class="btn-primary" style="width:100%; font-size:17px; padding:14px;">🌬️ Step 1: Take 1 Calm Breath First</button>
      </div>
      <div id="flex-planb-choices" class="choices-col" style="display:none;"></div>
      <div id="flex-planb-feedback" class="explain-box" style="display:none;"></div>
    `;

    if (p.sensory && p.sensory.autoRead !== false) {
      this.readCurrentActivity();
    }

    document.getElementById('btn-flex-take-breath').onclick = () => {
      const btn = document.getElementById('btn-flex-take-breath');
      btn.disabled = true;
      btn.textContent = '🫧 Breathing slowly... (2s)';
      sounds.playClick();
      setTimeout(() => {
        this.planBBreathed = true;
        document.getElementById('flex-planb-breath-box').style.display = 'none';
        const choicesEl = document.getElementById('flex-planb-choices');
        choicesEl.style.display = 'grid';
        choicesEl.innerHTML = '';
        let solved = false;
        const indexed = day.options.map((opt, idx) => ({ opt, isBest: idx === day.bestIndex }));
        for (let i = indexed.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
        }
        indexed.forEach(item => {
          const row = document.createElement('div');
          row.className = 'choice-row';

          const b = document.createElement('button');
          b.className = 'ausome-choice-btn';
          b.textContent = item.opt;
          b.onclick = () => {
            if (solved) return;
            const fb = document.getElementById('flex-planb-feedback');
            fb.style.display = 'block';
            if (item.isBest) {
              solved = true;
              choicesEl.querySelectorAll('.ausome-choice-btn').forEach(btnEl => { btnEl.disabled = true; });
              b.classList.add('correct');
              sounds.playCorrect();
              fb.innerHTML = `<b>🌟 ${day.praise}</b>`;
              sounds.playVoiceClip(`flex_${day.day}_ok`, day.praise);
              this.showCompleteBanner(day);
            } else {
              b.classList.add('gentle-try');
              sounds.playGentleCue();
              fb.innerHTML = `💛 <b>Gentle Hint:</b> ${day.gentleCoach}`;
              sounds.playVoiceClip('flex_planb_coach', day.gentleCoach);
            }
          };

          const speakBtn = document.createElement('button');
          speakBtn.className = 'choice-speak-btn';
          speakBtn.textContent = '🔊';
          speakBtn.title = 'Hear this choice';
          speakBtn.onclick = (e) => {
            e.stopPropagation();
            sounds.playOptionClip(item.opt);
          };

          row.appendChild(b);
          row.appendChild(speakBtn);
          choicesEl.appendChild(row);
        });
      }, 1800);
    };
  }

  renderTraffic(day) {
    this.cancelTimers();
    this.raceProgress = 0;
    this.raceSignal = 'go';
    this.raceStep = 0;
    this.raceFinished = false;
    const body = document.getElementById('flex-stage-body');
    const bgImg = day.image || 'assets/brain/brain_traffic_game.jpg';
    const hasSwitch = day.phase >= 2;

    body.innerHTML = `
      <p class="subtitle-text" style="margin-bottom:8px;">${day.prompt}</p>
      <div class="traffic-arena">
        <img src="${bgImg}" class="flex-scene-img" alt="${day.title}" style="height:120px;">
        <div class="traffic-hud">
          <div class="traffic-bulbs">
            <span id="tbulb-red" class="t-bulb red">🔴</span>
            <span id="tbulb-yellow" class="t-bulb yellow">🟡</span>
            <span id="tbulb-green" class="t-bulb green lit">🟢</span>
          </div>
          <div id="flex-traffic-label" class="traffic-status-pill">🟢 GREEN! Tap GO to race!</div>
          <div id="flex-traffic-pct" class="badge-pill">0%</div>
        </div>
        <div class="race-track">
          <div id="flex-race-fill" class="race-fill" style="width:0%;"></div>
          <div id="flex-race-runner" class="race-runner" style="left:4%;">${day.emoji}</div>
          <div class="race-finish">🏁</div>
        </div>
      </div>
      <div class="race-controls">
        <button id="btn-flex-traffic-tap" class="btn-primary" style="flex:1; font-size:18px; padding:15px;">🟢 GO! TAP!</button>
        <button id="btn-flex-traffic-switch" class="btn-secondary" style="flex:1; font-size:18px; padding:15px; display:${hasSwitch ? 'block' : 'none'};">⭐ SWITCH!</button>
      </div>
      <div id="flex-traffic-msg" class="note-muted" style="text-align:center; margin-top:8px; min-height:22px; font-weight:700;"></div>
    `;

    const p = profileManager.getCurrentProfile();
    if (p.sensory && p.sensory.autoRead !== false) {
      this.readCurrentActivity();
    }
    this._setupRaceControls(day);
    this._advanceRaceSignal(day, 'go', true);
  }

  _updateRaceVisuals() {
    const fill = document.getElementById('flex-race-fill');
    const runner = document.getElementById('flex-race-runner');
    const pctEl = document.getElementById('flex-traffic-pct');
    const pct = Math.min(100, Math.max(0, Math.round(this.raceProgress)));
    if (fill) fill.style.width = `${pct}%`;
    if (runner) runner.style.left = `${4 + (pct * 0.84)}%`;
    if (pctEl) pctEl.textContent = `${pct}%`;
  }

  _setupRaceControls(day) {
    const goBtn = document.getElementById('btn-flex-traffic-tap');
    const swBtn = document.getElementById('btn-flex-traffic-switch');
    const msg = document.getElementById('flex-traffic-msg');
    const runner = document.getElementById('flex-race-runner');

    const finishIfReady = () => {
      if (this.raceProgress >= 100 && !this.raceFinished) {
        this.raceFinished = true;
        this.cancelTimers();
        if (goBtn) goBtn.disabled = true;
        if (swBtn) swBtn.disabled = true;
        if (msg) msg.textContent = '🏁 Finish line! Awesome flexible brain!';
        sounds.playCorrect();
        sounds.playVoiceClip('flex_traffic_ok', 'Awesome flexible brain! You did a great job stopping and switching gears!');
        this.showCompleteBanner(day);
      }
    };

    if (goBtn) {
      goBtn.onclick = () => {
        if (this.raceFinished) return;
        if (this.raceSignal === 'go') {
          this.raceProgress = Math.min(100, this.raceProgress + 9);
          sounds.playClick();
          if (runner) {
            runner.style.transform = 'translateY(-6px) scale(1.12)';
            setTimeout(() => { if (runner) runner.style.transform = 'translateY(0) scale(1)'; }, 140);
          }
          if (msg) msg.textContent = '💨 Zoom! Keep tapping on Green!';
          this._updateRaceVisuals();
          finishIfReady();
        } else if (this.raceSignal === 'freeze') {
          sounds.playGentleCue();
          sounds.playVoiceClip('flex_sig_wiggle', 'Oops! Slippery brakes — calm hands until green!');
          if (msg) msg.textContent = '💛 Slippery brakes! Wait with calm hands on Red!';
        } else {
          sounds.playGentleCue();
          if (msg) msg.textContent = '⭐ Yellow Switch! Tap the ⭐ SWITCH button instead!';
        }
      };
    }

    if (swBtn) {
      swBtn.onclick = () => {
        if (this.raceFinished) return;
        if (this.raceSignal === 'switch') {
          this.raceProgress = Math.min(100, this.raceProgress + 22);
          sounds.playCorrect();
          if (msg) msg.textContent = '⭐ Turbo Switch Boost! (+22%)';
          this._updateRaceVisuals();
          finishIfReady();
        } else if (this.raceSignal === 'freeze') {
          sounds.playGentleCue();
          if (msg) msg.textContent = '💛 Red Light means calm hands!';
        } else {
          sounds.playGentleCue();
          if (msg) msg.textContent = '🟢 Green Light — tap GO!';
        }
      };
    }
  }

  _advanceRaceSignal(day, signal, silent = false) {
    this.cancelTimers();
    if (this.raceFinished) return;
    this.raceSignal = signal;

    const rBulb = document.getElementById('tbulb-red');
    const yBulb = document.getElementById('tbulb-yellow');
    const gBulb = document.getElementById('tbulb-green');
    const lbl = document.getElementById('flex-traffic-label');
    const msg = document.getElementById('flex-traffic-msg');
    if (!lbl) return;

    if (rBulb) rBulb.classList.toggle('lit', signal === 'freeze');
    if (yBulb) yBulb.classList.toggle('lit', signal === 'switch');
    if (gBulb) gBulb.classList.toggle('lit', signal === 'go');

    if (signal === 'go') {
      lbl.textContent = '🟢 GREEN! Tap GO to race!';
      if (!silent) sounds.playVoiceClip('flex_sig_go', 'Green light! Tap to go!');
      this.trafficTimer = setTimeout(() => this._advanceRaceSignal(day, 'freeze'), 2800);
    } else if (signal === 'freeze') {
      lbl.textContent = '🔴 RED! Freeze hands!';
      if (!silent) sounds.playVoiceClip('flex_sig_red', 'Red light! Freeze your hands!');
      const nextSig = day.phase >= 2 ? 'switch' : 'go';
      this.trafficTimer = setTimeout(() => {
        if (this.raceFinished) return;
        this.raceProgress = Math.min(100, this.raceProgress + 10);
        this._updateRaceVisuals();
        if (msg) msg.textContent = '✨ Calm Freeze Bonus! (+10%)';
        if (this.raceProgress >= 100) {
          this.raceFinished = true;
          sounds.playCorrect();
          sounds.playVoiceClip('flex_traffic_ok', 'Awesome flexible brain! You did a great job stopping and switching gears!');
          this.showCompleteBanner(day);
          return;
        }
        this._advanceRaceSignal(day, nextSig);
      }, 2100);
    } else {
      lbl.textContent = '🟡 SWITCH! Tap ⭐ SWITCH!';
      if (!silent) sounds.playVoiceClip('flex_sig_switch', 'Yellow switch! Tap the Star!');
      this.trafficTimer = setTimeout(() => this._advanceRaceSignal(day, 'go'), 2500);
    }
  }

  renderBreath(day) {
    this.breathCount = 0;
    const p = profileManager.getCurrentProfile();
    const body = document.getElementById('flex-stage-body');
    const tlLine = (p.languageMode === 'bilingual' && day.affirmationTl)
      ? `<div style="margin-top:4px; color:#0f766e; font-weight:700;">🇵🇭 ${day.affirmationTl}</div>`
      : '';
    const skyImg = day.image || 'assets/brain/brain_breath_sky.jpg';

    body.innerHTML = `
      <img src="${skyImg}" class="flex-scene-img" alt="${day.title}" style="height:120px;">
      <p class="subtitle-text" style="margin-top:6px;">${day.prompt}</p>
      <div class="breath-stage">
        <div id="flex-breath-cloud" style="font-size:64px; transition: transform 0.5s ease;">☁️</div>
        <div id="flex-breath-counter" style="font-weight:800; margin:8px 0;">0 / ${day.breathsNeeded} Calm Breaths</div>
        <button id="btn-flex-breath-step" class="btn-primary" style="width:100%; font-size:18px; padding:14px;">🌬️ Take Calm Breath (1/3)</button>
      </div>
      <div id="flex-breath-reveal" class="explain-box" style="display:none; text-align:center;">
        <div style="font-size:56px;">${day.revealEmoji}</div>
        <h3 style="margin:6px 0;">${day.revealTitle}</h3>
        <div>${day.affirmationEn}</div>
        ${tlLine}
      </div>
    `;

    if (p.sensory && p.sensory.autoRead !== false) {
      this.readCurrentActivity();
    }
    const btn = document.getElementById('btn-flex-breath-step');
    btn.onclick = () => {
      this.breathCount++;
      sounds.playClick();
      const cloud = document.getElementById('flex-breath-cloud');
      const cnt = document.getElementById('flex-breath-counter');
      if (cloud) cloud.style.transform = `scale(${1 + this.breathCount * 0.12})`;
      if (cnt) cnt.textContent = `${this.breathCount} / ${day.breathsNeeded} Calm Breaths`;

      if (this.breathCount < day.breathsNeeded) {
        btn.textContent = `🌬️ Take Calm Breath (${this.breathCount + 1}/${day.breathsNeeded})`;
      } else {
        btn.style.display = 'none';
        if (cloud) cloud.style.display = 'none';
        const rev = document.getElementById('flex-breath-reveal');
        if (rev) rev.style.display = 'block';
        sounds.playCorrect();
        sounds.playVoiceClip(`flex_${day.day}_ok`, `${day.revealTitle}. ${day.affirmationEn}`);
        this.showCompleteBanner(day);
      }
    };
  }

  showCompleteBanner(day) {
    const res = profileManager.completeFlexBrainDay(day.day);
    app.renderHome();
    const body = document.getElementById('flex-stage-body');
    if (!body || document.getElementById('flex-done-banner')) return;

    const banner = document.createElement('div');
    banner.id = 'flex-done-banner';
    banner.className = 'explain-box';
    banner.style.marginTop = '14px';
    banner.style.textAlign = 'center';
    const starNote = res.isFirstCompletion ? '⭐ +1 Token Board Star earned!' : '✅ Great practice replay!';
    banner.innerHTML = `
      <div style="font-size:18px; font-weight:800; color:#065f46;">🎉 Activity #${day.day} Complete!</div>
      <div style="margin:6px 0;">${starNote} (${res.totalCompleted} total sessions)</div>
      <button id="btn-flex-done-back" class="btn-primary" style="width:100%; margin-top:8px;">🧠 Back to Brain Gym</button>
    `;
    body.appendChild(banner);
    document.getElementById('btn-flex-done-back').onclick = () => this.backToMap();
  }

  openPlanBModal() {
    const modal = document.getElementById('plan-b-modal');
    if (!modal) return;
    const msgEl = document.getElementById('plan-b-step-msg');
    const choicesEl = document.getElementById('plan-b-choices');
    if (msgEl) msgEl.textContent = '1. Take 1 slow breath together. 2. Tap a calm Plan B!';
    if (choicesEl) {
      choicesEl.innerHTML = '';
      const quickPlans = [
        { emoji: '📅', text: 'Ask for Plan A tomorrow (Bukas na lang!)' },
        { emoji: '🔄', text: 'Pick another color or choice today' },
        { emoji: '🫧', text: 'Take a 2-minute quiet break first' },
        { emoji: '🤗', text: 'Ask Mom or Dad for a calm hug' }
      ];
      quickPlans.forEach((item, idx) => {
        const b = document.createElement('button');
        b.className = 'ausome-choice-btn';
        b.textContent = `${item.emoji} ${item.text}`;
        b.onclick = () => {
          sounds.playCorrect();
          sounds.playVoiceClip(`planb_quick_${idx}`, item.text);
          if (msgEl) msgEl.textContent = `🌟 Awesome Plan B: "${item.text}"`;
        };
        choicesEl.appendChild(b);
      });
    }
    modal.classList.add('active');
  }

  closePlanBModal() {
    sounds.stopSpeaking();
    const modal = document.getElementById('plan-b-modal');
    if (modal) modal.classList.remove('active');
  }
}

const flexBrain = new FlexBrainManager();
