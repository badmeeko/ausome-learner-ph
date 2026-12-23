// Ausome Learner PH — Gentle 3-Stage Learning Engine
// Study Deck -> Guided Practice -> Star Challenge
// Features: "First -> Then" Visual Schedule, Tap-to-Hear on EVERY choice,
// Listen-First lock on wrong answers, and Strengths-Based Progress!

class LearnEngine {
  constructor() {
    this.activeModuleId = 'feelings';
    this.studyIndex = 0;
    this.mode = 'practice'; // 'practice' or 'challenge'
    this.questions = [];
    this.currentIndex = 0;
    this.firstTryCorrect = 0;
    this.currentMissed = false;
    this.locked = false;
    this.explainActive = false;
    this.advanceTimer = null;
    this.autoReadKeys = new Set();
  }

  cancelAdvanceTimer() {
    if (this.advanceTimer) {
      clearTimeout(this.advanceTimer);
      this.advanceTimer = null;
    }
  }

  getModule(id = this.activeModuleId) {
    return AUSOME_DATA.modules.find(m => m.id === id) || AUSOME_DATA.modules[0];
  }

  openModuleHub(moduleId) {
    this.activeModuleId = moduleId;
    const mod = this.getModule(moduleId);
    const p = profileManager.getCurrentProfile();
    const st = p.moduleStats[mod.id] || { sessions: 0, bestPct: 0, confidence: 'Exploring' };

    document.getElementById('hub-mod-badge').textContent = `${mod.emoji} ${mod.title}`;
    document.getElementById('hub-mod-title').textContent = mod.title;
    document.getElementById('hub-mod-subtitle').textContent = mod.subtitle;
    document.getElementById('hub-mod-status').innerHTML = `🌟 Level: <b>${st.confidence}</b> • Sessions: <b>${st.sessions}</b> • Best: <b>${st.bestPct}%</b>`;
    document.getElementById('hub-session-len-note').textContent = `Session length: ${p.sessionLength} questions (editable in Parent Hub)`;

    app.showView('view-module-hub');
  }

  // --- STAGE 1: VISUAL STUDY DECK ---
  startStudy() {
    this.studyIndex = 0;
    this.autoReadKeys.clear();
    app.showView('view-study');
    this.renderStudyCard();
  }

  renderStudyCard() {
    const mod = this.getModule();
    const cards = mod.studyCards;
    const card = cards[this.studyIndex];

    document.getElementById('study-header').textContent = `${mod.emoji} ${mod.title}`;
    document.getElementById('study-counter').textContent = `Card ${this.studyIndex + 1} of ${cards.length}`;
    document.getElementById('study-lesson').textContent = `${card.emoji} ${card.lesson}`;
    document.getElementById('study-title').textContent = card.title;
    document.getElementById('study-body').innerHTML = card.contentHtml;

    const prevBtn = document.getElementById('btn-study-prev');
    const nextBtn = document.getElementById('btn-study-next');
    const startBtn = document.getElementById('btn-study-start');

    prevBtn.disabled = this.studyIndex === 0;
    prevBtn.style.opacity = this.studyIndex === 0 ? '0.45' : '1';

    if (this.studyIndex === cards.length - 1) {
      nextBtn.style.display = 'none';
      startBtn.style.display = 'block';
      const p = profileManager.getCurrentProfile();
      if (p.moduleStats[mod.id]) p.moduleStats[mod.id].studied = true;
      profileManager.saveState();
    } else {
      nextBtn.style.display = 'block';
      startBtn.style.display = 'none';
    }

    const key = `study_${mod.id}_${this.studyIndex}`;
    if (!this.autoReadKeys.has(key)) {
      this.autoReadKeys.add(key);
      this.readCurrentStudyCard();
    }
  }

  readCurrentStudyCard() {
    const mod = this.getModule();
    const card = mod.studyCards[this.studyIndex];
    if (!card) return;
    const fallback = (card.spokenSteps || []).map(s => s.text || s).join(' ');
    sounds.playVoiceClip(`card_${mod.id}_${this.studyIndex}`, fallback);
  }

  nextStudyCard() {
    const mod = this.getModule();
    if (this.studyIndex < mod.studyCards.length - 1) {
      sounds.stopSpeaking();
      sounds.playClick();
      this.studyIndex++;
      this.renderStudyCard();
    }
  }

  prevStudyCard() {
    if (this.studyIndex > 0) {
      sounds.stopSpeaking();
      sounds.playClick();
      this.studyIndex--;
      this.renderStudyCard();
    }
  }

  // --- STAGE 2 & 3: GUIDED PRACTICE / STAR CHALLENGE ---
  startSession(mode = 'practice') {
    this.mode = mode;
    const mod = this.getModule();
    const p = profileManager.getCurrentProfile();
    const count = Math.min(mod.questions.length, p.sessionLength || 5);

    this.questions = [...mod.questions]
      .sort(() => Math.random() - 0.5)
      .slice(0, count)
      .map(q => ({
        ...q,
        shuffledOptions: [...q.options].sort(() => Math.random() - 0.5)
      }));

    this.currentIndex = 0;
    this.firstTryCorrect = 0;
    this.autoReadKeys.clear();
    app.showView('view-quiz');
    this.showQuestion();
  }

  renderFirstThenBar() {
    const p = profileManager.getCurrentProfile();
    const total = this.questions.length;
    const tb = p.tokenBoard;
    const starsHtml = Array.from({ length: total }, (_, i) => (i < this.currentIndex ? '⭐' : '○')).join(' ');
    const bar = document.getElementById('first-then-strip');
    if (bar) {
      bar.innerHTML = `
        <div class="ft-block"><b>FIRST:</b> ${starsHtml} <span style="font-size:13px;opacity:0.85;">(${this.currentIndex}/${total})</span></div>
        <div class="ft-arrow">➡️</div>
        <div class="ft-block ft-then"><b>THEN:</b> ${tb.rewardEmoji} ${tb.rewardName}</div>
      `;
    }
  }

  showQuestion() {
    this.cancelAdvanceTimer();
    if (this.currentIndex >= this.questions.length) {
      this.finishSession();
      return;
    }

    this.locked = false;
    this.explainActive = false;
    this.currentMissed = false;
    const q = this.questions[this.currentIndex];
    const p = profileManager.getCurrentProfile();
    const mod = this.getModule();
    const total = this.questions.length;

    document.getElementById('quiz-header').textContent = `${mod.emoji} ${this.mode === 'practice' ? 'Guided Practice' : 'Star Challenge'}`;
    document.getElementById('quiz-progress-text').textContent = `Question ${this.currentIndex + 1} of ${total}`;
    document.getElementById('quiz-bar').style.width = `${(this.currentIndex / total) * 100}%`;
    document.getElementById('quiz-lesson').textContent = q.lesson;
    document.getElementById('quiz-prompt').textContent = q.prompt;

    const helperEl = document.getElementById('quiz-english-helper');
    if (helperEl) {
      if (p.languageMode === 'bilingual' && q.englishHelper && this.mode === 'practice') {
        helperEl.innerHTML = `🇬🇧 <b>Helper:</b> ${q.englishHelper}`;
        helperEl.style.display = 'block';
      } else {
        helperEl.style.display = 'none';
      }
    }

    document.getElementById('quiz-visual').innerHTML = q.visualHtml || '';
    document.getElementById('quiz-hint-box').style.display = 'none';
    document.getElementById('quiz-explain-box').style.display = 'none';
    const nextQBtn = document.getElementById('btn-quiz-next');
    if (nextQBtn) nextQBtn.style.display = 'none';
    document.getElementById('btn-quiz-hint').style.display = (this.mode === 'practice') ? 'inline-flex' : 'none';

    this.renderFirstThenBar();

    // Render choices with Tap-to-Hear 🔊 button on the LEFT (16px gap for fine-motor comfort)
    const container = document.getElementById('quiz-choices');
    container.innerHTML = '';
    q.shuffledOptions.forEach(opt => {
      const row = document.createElement('div');
      row.className = 'choice-row';

      const speakBtn = document.createElement('button');
      speakBtn.className = 'choice-speak-btn';
      speakBtn.type = 'button';
      speakBtn.setAttribute('aria-label', `Listen to ${opt}`);
      speakBtn.textContent = '🔊';
      speakBtn.onclick = (e) => {
        e.stopPropagation();
        if (this.explainActive) return;
        sounds.playOptionClip(opt);
      };

      const ansBtn = document.createElement('button');
      ansBtn.className = 'choice-btn ausome-choice-btn';
      ansBtn.textContent = opt;
      ansBtn.onclick = () => this.handleAnswer(opt, ansBtn);

      row.appendChild(speakBtn);
      row.appendChild(ansBtn);
      container.appendChild(row);
    });

    const key = `q_${this.mode}_${this.currentIndex}_${q.id}`;
    if (!this.autoReadKeys.has(key)) {
      this.autoReadKeys.add(key);
      this.readCurrentQuestion();
    }
  }

  readCurrentQuestion() {
    if (this.explainActive) return;
    const q = this.questions[this.currentIndex];
    if (!q) return;
    const fallback = q.englishHelper ? `${q.prompt} ${q.englishHelper}` : q.prompt;
    sounds.playVoiceClip(`${q.id}_q`, fallback);
  }

  showHint() {
    if (this.explainActive) return;
    const q = this.questions[this.currentIndex];
    const box = document.getElementById('quiz-hint-box');
    if (!q || !box) return;
    box.innerHTML = `💡 <b>Helpful Clue:</b> ${q.hint}`;
    box.style.display = 'block';
    sounds.playClick();
    sounds.playVoiceClip(`${q.id}_hint`, q.hint);
  }

  handleAnswer(selected, btnEl) {
    if (this.locked) return;
    sounds.stopSpeaking();
    const q = this.questions[this.currentIndex];

    if (selected === q.answer) {
      this.locked = true;
      if (!this.currentMissed) this.firstTryCorrect++;
      sounds.playCorrect();
      btnEl.classList.add('correct');

      const p = profileManager.getCurrentProfile();
      const nextQBtn = document.getElementById('btn-quiz-next');
      if (p.manualNext && nextQBtn) {
        nextQBtn.style.display = 'block';
        nextQBtn.onclick = () => {
          sounds.playClick();
          this.currentIndex++;
          this.showQuestion();
        };
      } else {
        this.advanceTimer = setTimeout(() => {
          this.advanceTimer = null;
          this.currentIndex++;
          this.showQuestion();
        }, 1100);
      }
    } else {
      this.locked = true;
      this.explainActive = true;
      this.currentMissed = true;
      sounds.playGentleCue();
      btnEl.classList.add('gentle-try');

      const explainBox = document.getElementById('quiz-explain-box');
      const explainText = document.getElementById('quiz-explain-text');
      const gotItBtn = document.getElementById('btn-quiz-got-it');

      const exp = q.explanation || `Let us look closely together!`;
      explainText.innerHTML = `<b>Good try! Let us look together:</b><br>${exp}`;
      explainBox.style.display = 'block';

      let unlocked = false;
      const unlockGotIt = () => {
        if (unlocked) return;
        unlocked = true;
        gotItBtn.disabled = false;
        gotItBtn.classList.remove('btn-listening-lock');
        gotItBtn.textContent = '👍 Got It! Try Again 🔄';
      };

      gotItBtn.disabled = true;
      gotItBtn.classList.add('btn-listening-lock');
      gotItBtn.textContent = '🔊 Listen first...';
        gotItBtn.onclick = () => {
        if (gotItBtn.disabled) return;
        sounds.stopSpeaking();
        sounds.playClick();
        explainBox.style.display = 'none';
        btnEl.classList.remove('gentle-try');
        this.explainActive = false;
        this.locked = false;
      };

      sounds.playVoiceClip(`${q.id}_exp`, `Good try! ${exp}`, 420, unlockGotIt);
    }
  }

  finishSession() {
    const p = profileManager.getCurrentProfile();
    const mod = this.getModule();
    const total = this.questions.length;
    const pct = Math.round((this.firstTryCorrect / total) * 100);
    const st = profileManager.recordModuleSession(mod.id, pct);

    // Award 1 Token Board star for completing a session!
    const earnedStar = (this.mode === 'challenge' ? pct >= (p.masteryTarget || 80) : true);
    if (earnedStar) {
      profileManager.awardStar(1);
    }

    document.getElementById('quiz-bar').style.width = '100%';
    sounds.stopSpeaking();
    sounds.playCorrect();

    const modal = document.getElementById('result-modal');
    document.getElementById('result-icon').textContent = earnedStar ? '⭐' : '💛';
    document.getElementById('result-title').textContent = earnedStar ? 'Awesome Effort!' : 'Great Practicing!';
    document.getElementById('result-message').innerHTML = `
      Way to go, <b>${p.name}</b>!<br>
      You completed <b>${total} questions</b> in <b>${mod.title}</b> (${pct}% first-try).<br>
      Skill Level: <b>${st.confidence}</b> • Token Board: <b>${p.tokenBoard.starsEarned} / ${p.tokenBoard.starGoal} ⭐</b>!
    `;
    const retryBtn = document.getElementById('result-retry-btn');
    if (retryBtn) {
      if (!earnedStar) {
        retryBtn.style.display = 'block';
        retryBtn.onclick = () => {
          modal.classList.remove('active');
          this.startSession('challenge');
        };
      } else {
        retryBtn.style.display = 'none';
      }
    }

    document.getElementById('result-action-btn').onclick = () => {
      modal.classList.remove('active');
      app.showHome();
    };
    modal.classList.add('active');
  }
}

const learnEngine = new LearnEngine();
