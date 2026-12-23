// Sensory-Friendly Audio Engine: Offline MP3 Playback, Variable Speech Speed, AAC Sequence & Gentle Feedback
class AusomeSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.voiceEnabled = true;
    this.sfxEnabled = true;
    this.gentleSounds = true;
    this.speechRate = 0.90;
    this.voiceAudio = (typeof Audio !== 'undefined') ? new Audio() : null;
    this.voiceUnlocked = false;
    this.pendingOnComplete = null;
    this.initUserGesture();
  }

  initUserGesture() {
    const unlock = () => {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this.voiceAudio && !this.voiceUnlocked) {
        this.voiceUnlocked = true;
        try {
          this.voiceAudio.muted = true;
          const p = this.voiceAudio.play();
          if (p && typeof p.then === 'function') {
            p.then(() => {
              this.voiceAudio.pause();
              this.voiceAudio.muted = false;
            }).catch(() => { this.voiceAudio.muted = false; });
          } else {
            this.voiceAudio.muted = false;
          }
        } catch (e) {
          this.voiceAudio.muted = false;
        }
      }
    };
    window.addEventListener('touchstart', unlock, { once: true });
    window.addEventListener('click', unlock, { once: true });
  }

  setSpeechRate(rate) {
    const r = Number(rate);
    if (r >= 0.65 && r <= 1.25) {
      this.speechRate = r;
      if (this.voiceAudio) this.voiceAudio.playbackRate = r;
    }
  }

  setGentleSounds(enabled) {
    this.gentleSounds = !!enabled;
  }

  setVoiceEnabled(enabled) {
    this.voiceEnabled = enabled !== false;
    if (!this.voiceEnabled) {
      const cb = this.pendingOnComplete;
      this.stopSpeaking();
      if (typeof cb === 'function') cb();
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled !== false;
  }

  unlockPendingCallback() {
    const cb = this.pendingOnComplete;
    this.pendingOnComplete = null;
    if (typeof cb === 'function') cb();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopSoftRain();
      const cb = this.pendingOnComplete;
      this.stopSpeaking();
      if (typeof cb === 'function') cb();
    }
    return this.muted;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  // Normalize option text for lookup in OPTION_AUDIO_MAP
  optionClipId(rawText) {
    if (!rawText) return null;
    if (typeof OPTION_AUDIO_MAP !== 'undefined' && OPTION_AUDIO_MAP[rawText]) {
      return OPTION_AUDIO_MAP[rawText];
    }
    return null;
  }

  speakFallback(text, onComplete = null) {
    if (this.muted || !this.voiceEnabled || !text) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    const myToken = (this.speechToken = (this.speechToken || 0) + 1);
    let done = false;
    const finishOnce = () => {
      if (done) return;
      done = true;
      if (this.pendingOnComplete === finishOnce) this.pendingOnComplete = null;
      if (typeof onComplete === 'function') onComplete();
    };
    this.pendingOnComplete = finishOnce;

    try {
      if (window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') {
        window.AndroidTTS.speak(text);
        this.speechTimer = setTimeout(() => { if (this.speechToken === myToken) finishOnce(); }, Math.min(12000, Math.max(1800, text.length * 65)));
        return;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = this.speechRate;
        u.onend = () => { if (this.speechToken === myToken) finishOnce(); };
        u.onerror = () => finishOnce();
        window.speechSynthesis.speak(u);
        return;
      }
    } catch (e) {}
    finishOnce();
  }

  playVoiceClip(clipId, fallbackText = '', pauseMs = 420, onComplete = null) {
    if (this.muted || !this.voiceEnabled) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    this.stopSpeaking();

    const myToken = (this.speechToken = (this.speechToken || 0) + 1);
    let done = false;
    const finishOnce = () => {
      if (done) return;
      done = true;
      if (this.pendingOnComplete === finishOnce) this.pendingOnComplete = null;
      if (this.voiceSafetyTimer) {
        clearTimeout(this.voiceSafetyTimer);
        this.voiceSafetyTimer = null;
      }
      if (typeof onComplete === 'function') onComplete();
    };
    this.pendingOnComplete = finishOnce;

    const manifest = (typeof VOICE_MANIFEST !== 'undefined') ? VOICE_MANIFEST : null;
    if (manifest && clipId && manifest[clipId] && typeof Audio !== 'undefined') {
      try {
        const audio = this.voiceAudio || (this.voiceAudio = new Audio());
        audio.pause();
        audio.onended = null;
        audio.onerror = null;
        audio.onloadedmetadata = null;
        audio.muted = false;
        audio.src = manifest[clipId];
        audio.playbackRate = this.speechRate;
        audio.currentTime = 0;
        this.currentVoiceAudio = audio;

        audio.onended = () => { if (this.speechToken === myToken) finishOnce(); };
        audio.onerror = () => {
          if (this.speechToken !== myToken) return;
          if (fallbackText) this.speakFallback(fallbackText, finishOnce);
          else finishOnce();
        };

        if (typeof onComplete === 'function') {
          audio.onloadedmetadata = () => {
            if (this.speechToken !== myToken) return;
            if (isFinite(audio.duration) && audio.duration > 0) {
              if (this.voiceSafetyTimer) clearTimeout(this.voiceSafetyTimer);
              const scaledMs = Math.ceil((audio.duration / this.speechRate) * 1000) + 1600;
              this.voiceSafetyTimer = setTimeout(() => { if (this.speechToken === myToken) finishOnce(); }, scaledMs);
            }
          };
          this.voiceSafetyTimer = setTimeout(() => { if (this.speechToken === myToken) finishOnce(); }, 25000);
        }

        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (this.speechToken !== myToken) return;
            if (fallbackText) this.speakFallback(fallbackText, finishOnce);
            else finishOnce();
          });
        }
        return;
      } catch (e) {}
    }

    if (fallbackText) {
      this.speakFallback(fallbackText, finishOnce);
    } else {
      finishOnce();
    }
  }

  // Play an individual answer choice (Tap-to-Hear button on every choice)
  playOptionClip(optionText) {
    const cid = this.optionClipId(optionText);
    const cleanFallback = String(optionText || '').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ').trim();
    this.playVoiceClip(cid, cleanFallback);
  }

  // Play a sequence of clips (used by Quick-Speak AAC Sentence Strip)
  playClipSequence(items = [], index = 0) {
    if (this.muted || !this.voiceEnabled || !items || index >= items.length) return;
    const item = items[index];
    const next = () => {
      if (index + 1 < items.length) {
        this.speechTimer = setTimeout(() => this.playClipSequence(items, index + 1), 120);
      }
    };
    if (item.audioData) {
      this.playDataUrl(item.audioData, item.fallbackText, next);
    } else {
      this.playVoiceClip(item.clipId, item.fallbackText, 180, next);
    }
  }

  playDataUrl(dataUrl, fallbackText = '', onComplete = null) {
    if (this.muted || !this.voiceEnabled) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }
    this.stopSpeaking();
    const myToken = (this.speechToken = (this.speechToken || 0) + 1);
    let done = false;
    const finishOnce = () => {
      if (done) return;
      done = true;
      if (this.pendingOnComplete === finishOnce) this.pendingOnComplete = null;
      if (this.voiceSafetyTimer) {
        clearTimeout(this.voiceSafetyTimer);
        this.voiceSafetyTimer = null;
      }
      if (typeof onComplete === 'function') onComplete();
    };
    this.pendingOnComplete = finishOnce;
    if (dataUrl && typeof Audio !== 'undefined') {
      try {
        const audio = this.voiceAudio || (this.voiceAudio = new Audio());
        audio.pause();
        audio.onended = null;
        audio.onerror = null;
        audio.onloadedmetadata = null;
        audio.muted = false;
        audio.src = dataUrl;
        audio.playbackRate = 1.0;
        audio.currentTime = 0;
        this.currentVoiceAudio = audio;
        audio.onended = () => { if (this.speechToken === myToken) finishOnce(); };
        audio.onerror = () => {
          if (this.speechToken !== myToken) return;
          if (fallbackText) this.speakFallback(fallbackText, finishOnce);
          else finishOnce();
        };
        this.voiceSafetyTimer = setTimeout(() => { if (this.speechToken === myToken) finishOnce(); }, 8000);
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (this.speechToken !== myToken) return;
            if (fallbackText) this.speakFallback(fallbackText, finishOnce);
            else finishOnce();
          });
        }
        return;
      } catch (e) {}
    }
    if (fallbackText) this.speakFallback(fallbackText, finishOnce);
    else finishOnce();
  }

  toggleSoftRain() {
    if (this.muted || this.rainPlaying) {
      this.stopSoftRain();
      return false;
    }
    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 2;
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.5;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 650;

      const gain = ctx.createGain();
      gain.gain.value = 0.08;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      this.rainSource = source;
      this.rainGain = gain;
      this.rainPlaying = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  stopSoftRain() {
    this.rainPlaying = false;
    if (this.rainSource) {
      try { this.rainSource.stop(); } catch (e) {}
      try { this.rainSource.disconnect(); } catch (e) {}
      this.rainSource = null;
    }
    if (this.rainGain) {
      try { this.rainGain.disconnect(); } catch (e) {}
      this.rainGain = null;
    }
  }

  stopSpeaking() {
    this.speechToken = (this.speechToken || 0) + 1;
    if (this.speechTimer) {
      clearTimeout(this.speechTimer);
      this.speechTimer = null;
    }
    if (this.voiceSafetyTimer) {
      clearTimeout(this.voiceSafetyTimer);
      this.voiceSafetyTimer = null;
    }
    if (this.currentVoiceAudio) {
      try {
        this.currentVoiceAudio.onended = null;
        this.currentVoiceAudio.onerror = null;
        this.currentVoiceAudio.onloadedmetadata = null;
        this.currentVoiceAudio.pause();
        this.currentVoiceAudio.currentTime = 0;
      } catch (e) {}
      this.currentVoiceAudio = null;
    }
    try {
      if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') window.AndroidTTS.stop();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  playClick() {
    if (this.muted || !this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(this.gentleSounds ? 0.06 : 0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  }

  playCorrect() {
    if (this.muted || !this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99];
    const vol = this.gentleSounds ? 0.07 : 0.14;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.09);
      gain.gain.setValueAtTime(0.005, ctx.currentTime + i * 0.09);
      gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + i * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + i * 0.09 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.28);
    });
  }

  // Gentle non-punitive cue (silent when Gentle Sounds is ON so wrong answers never startle!)
  playGentleCue() {
    if (this.muted || !this.sfxEnabled || this.gentleSounds) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(220, ctx.currentTime + 0.16);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
  }
}

const sounds = new AusomeSoundEngine();
