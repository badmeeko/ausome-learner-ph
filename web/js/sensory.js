// Sensory Preferences Manager & Calm-Down Toolkit (Breathing Bubble + 5-4-3-2-1 Grounding + Coping Choices)
class SensoryManager {
  constructor() {
    this.breathTimer = null;
    this.breathPhase = 0;
  }

  applyProfileSensory(profile) {
    if (!profile || !profile.sensory) return;
    const s = profile.sensory;
    document.body.classList.remove('theme-calm', 'theme-bright', 'reduce-motion', 'focus-mode', 'large-text');
    document.body.classList.add(s.theme === 'bright' ? 'theme-bright' : 'theme-calm');
    if (s.reduceMotion) document.body.classList.add('reduce-motion');
    if (s.focusMode) document.body.classList.add('focus-mode');
    if (s.largeText) document.body.classList.add('large-text');

    sounds.setSpeechRate(s.speechRate || 0.90);
    sounds.setGentleSounds(s.gentleSounds !== false);
    sounds.setVoiceEnabled(s.voiceEnabled !== false);
    sounds.setSfxEnabled(s.sfxEnabled !== false);
  }

  openCalmCorner() {
    const modal = document.getElementById('calm-modal');
    if (!modal) return;
    profileManager.recordCalmBreak();
    sounds.unlockPendingCallback(); // Never trap a child in "Listen first..." if they take a Calm Break
    sounds.stopSpeaking(); // Silent-first: never startle with auto-voice during overload
    modal.classList.add('active');
    this.switchCalmTab('breath');
    this.startBreathingCycle();
  }

  switchCalmTab(tab) {
    document.querySelectorAll('.calm-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.calmtab === tab);
    });
    const breathPane = document.getElementById('calm-pane-breath');
    const popPane = document.getElementById('calm-pane-pop');
    if (breathPane) breathPane.style.display = tab === 'breath' ? 'block' : 'none';
    if (popPane) popPane.style.display = tab === 'pop' ? 'block' : 'none';
    if (tab === 'pop') this.initBubblePop();
  }

  initBubblePop() {
    const grid = document.getElementById('calm-bubble-grid');
    if (!grid) return;
    grid.innerHTML = '';
    for (let i = 0; i < 12; i++) {
      const btn = document.createElement('button');
      btn.className = 'pop-bubble';
      btn.textContent = '🫧';
      btn.setAttribute('aria-label', 'Gentle bubble');
      btn.onclick = () => this.popBubble(btn);
      grid.appendChild(btn);
    }
  }

  popBubble(btn) {
    if (btn.classList.contains('popped')) return;
    btn.classList.add('popped');
    btn.textContent = '✨';
    sounds.playClick();
    const grid = document.getElementById('calm-bubble-grid');
    if (grid && grid.querySelectorAll('.pop-bubble:not(.popped)').length === 0) {
      setTimeout(() => this.initBubblePop(), 750);
    }
  }

  toggleRain() {
    if (sounds.muted) {
      sounds.stopSoftRain();
      const btn = document.getElementById('btn-calm-rain');
      if (btn) btn.textContent = '🌧️ Soft Rain (Muted)';
      return;
    }
    const playing = sounds.toggleSoftRain();
    const btn = document.getElementById('btn-calm-rain');
    if (btn) btn.textContent = playing ? '🌧️ Soft Rain: ON' : '🌧️ Soft Rain';
  }

  playBreathingGuide() {
    sounds.playVoiceClip('sys_breathe_guide', 'Let us take a slow calm breath together. Breathe in, hold gently, and breathe out.');
  }

  closeCalmCorner() {
    const modal = document.getElementById('calm-modal');
    if (modal) modal.classList.remove('active');
    if (this.breathTimer) {
      clearTimeout(this.breathTimer);
      this.breathTimer = null;
    }
    const bubble = document.getElementById('calm-breath-bubble');
    if (bubble) bubble.style.transform = 'scale(1)';
    sounds.stopSoftRain();
    const rainBtn = document.getElementById('btn-calm-rain');
    if (rainBtn) rainBtn.textContent = '🌧️ Soft Rain';
    sounds.stopSpeaking();
  }

  startBreathingCycle() {
    if (this.breathTimer) clearTimeout(this.breathTimer);
    const bubble = document.getElementById('calm-breath-bubble');
    const label = document.getElementById('calm-breath-label');
    if (!bubble || !label) return;

    const phases = [
      { text: '🌬️ Breathe In Slowly... (4s)', scale: '1.28', ms: 4000 },
      { text: '⏸️ Hold Gently... (2s)', scale: '1.28', ms: 2000 },
      { text: '🫧 Breathe Out Like a Bubble... (4s)', scale: '0.88', ms: 4000 }
    ];
    let idx = 0;

    const runPhase = () => {
      const ph = phases[idx];
      label.textContent = ph.text;
      bubble.style.transform = `scale(${ph.scale})`;
      idx = (idx + 1) % phases.length;
      this.breathTimer = setTimeout(runPhase, ph.ms);
    };
    runPhase();
  }

  playGroundingGuide() {
    sounds.playVoiceClip(
      'sys_grounding',
      'Look around calmly. Notice 5 things you can see, 4 things you can touch, 3 sounds you hear, 2 smells, and 1 deep breath. You are safe.'
    );
  }
}

const sensoryManager = new SensoryManager();
