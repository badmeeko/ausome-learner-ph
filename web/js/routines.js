// Visual Daily Routines (Daily Persistence + 1 Star/Day Guard) & Calm Transition Countdown Timer
class RoutinesManager {
  constructor() {
    this.activeRoutineId = 'morning';
    this.timerInterval = null;
    this.timerTotalSec = 0;
    this.timerLeftSec = 0;
    this.oneMinWarned = false;
  }

  selectRoutine(id) {
    this.activeRoutineId = id;
    sounds.playClick();
    this.render();
  }

  toggleStep(step) {
    const nowChecked = profileManager.toggleRoutineStep(this.activeRoutineId, step.id);
    if (nowChecked) {
      sounds.playCorrect();
      const p = profileManager.getCurrentProfile();
      const isEngOnly = p.languageMode === 'english';
      const spokenBase = step.spokenEn || step.title || step.label || '';
      const clipId = step.custom ? null : (isEngOnly ? `routine_en_${step.id}` : `routine_${step.id}`);
      const fallback = isEngOnly ? spokenBase : `${spokenBase} ${step.tagalog || ''}`.trim();
      sounds.playVoiceClip(clipId, fallback);
    } else {
      sounds.playClick();
    }
    this.render();
  }

  completeRoutine() {
    const granted = profileManager.claimRoutineStar(this.activeRoutineId);
    if (!granted) return;
    sounds.playCorrect();
    app.renderHome();
    this.render();
    const msg = document.getElementById('routine-celebrate-msg');
    if (msg) {
      msg.style.display = 'block';
      setTimeout(() => { msg.style.display = 'none'; }, 3500);
    }
  }

  startTransitionTimer(minutes) {
    this.stopTransitionTimer();
    this.timerTotalSec = minutes * 60;
    this.timerLeftSec = this.timerTotalSec;
    this.oneMinWarned = false;
    sounds.playClick();
    this.updateTimerUI();

    this.timerInterval = setInterval(() => {
      this.timerLeftSec--;
      if (this.timerLeftSec === 60 && this.timerTotalSec > 60 && !this.oneMinWarned) {
        this.oneMinWarned = true;
        sounds.playVoiceClip('sys_timer_1min', 'Almost done! One minute left.');
      }
      if (this.timerLeftSec <= 0) {
        this.timerLeftSec = 0;
        this.stopTransitionTimer();
        sounds.playCorrect();
        sounds.playVoiceClip('sys_timer_done', 'Time is up! Great job switching to what comes next.');
      }
      this.updateTimerUI();
    }, 1000);
  }

  stopTransitionTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.updateTimerUI();
  }

  updateTimerUI() {
    const disp = document.getElementById('transition-timer-display');
    const bar = document.getElementById('transition-timer-bar');
    const headerPill = document.getElementById('header-timer-pill');
    const mins = Math.floor(this.timerLeftSec / 60);
    const secs = this.timerLeftSec % 60;
    const text = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (disp) disp.textContent = text;
    if (bar && this.timerTotalSec > 0) {
      bar.style.width = `${(this.timerLeftSec / this.timerTotalSec) * 100}%`;
    }
    if (headerPill) {
      if (this.timerLeftSec > 0) {
        headerPill.textContent = `⏰ ${text}`;
        headerPill.style.display = 'inline-block';
      } else {
        headerPill.style.display = 'none';
      }
    }
  }

  render() {
    const p = profileManager.getCurrentProfile();
    const routine = AUSOME_DATA.routines.find(r => r.id === this.activeRoutineId) || AUSOME_DATA.routines[0];

    document.querySelectorAll('.routine-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.routine === routine.id);
    });

    const list = document.getElementById('routine-steps-list');
    if (!list) return;
    list.innerHTML = '';

    const steps = profileManager.getEffectiveRoutineSteps(routine);
    let doneCount = 0;
    let nextHighlighted = false;
    steps.forEach(step => {
      const isDone = profileManager.isRoutineStepChecked(routine.id, step.id);
      if (isDone) doneCount++;
      const isNextUp = !isDone && !nextHighlighted;
      if (isNextUp) nextHighlighted = true;

      const row = document.createElement('button');
      row.className = `routine-step-btn ${isDone ? 'done' : ''} ${isNextUp ? 'next-up' : ''}`.trim();
      const tlLine = (p.languageMode === 'bilingual' && step.tagalog)
        ? `<div class="routine-tl">${step.tagalog}</div>`
        : '';
      const nextBadge = isNextUp ? '<span class="next-step-pill">👉 NEXT</span>' : '';
      row.innerHTML = `
        <div class="routine-check">${isDone ? '✅' : '⬜'}</div>
        <div class="routine-emoji">${step.emoji}</div>
        <div class="routine-text">
          <div class="routine-en">${step.title || step.label}${nextBadge}</div>
          ${tlLine}
        </div>
      `;
      row.onclick = () => this.toggleStep(step);
      list.appendChild(row);
    });

    const claimBtn = document.getElementById('btn-routine-claim-star');
    const claimedBadge = document.getElementById('routine-claimed-badge');
    const allDone = steps.length > 0 && doneCount === steps.length;
    const alreadyClaimed = profileManager.isRoutineClaimedToday(routine.id);

    if (claimBtn) claimBtn.style.display = (allDone && !alreadyClaimed) ? 'block' : 'none';
    if (claimedBadge) claimedBadge.style.display = (allDone && alreadyClaimed) ? 'block' : 'none';

    // Social Stories list
    const storiesSec = document.getElementById('routines-stories-section');
    const storiesList = document.getElementById('routines-stories-list');
    if (storiesSec && storiesList) {
      const stories = p.socialStories || [];
      storiesSec.style.display = stories.length ? 'block' : 'none';
      storiesList.innerHTML = '';
      stories.forEach(story => {
        const btn = document.createElement('button');
        btn.className = 'story-card-pill';
        btn.innerHTML = `<span>${story.emoji || '📖'}</span><span>${story.title}</span>`;
        btn.onclick = () => this.openStoryViewer(story);
        storiesList.appendChild(btn);
      });
    }
  }

  openStoryViewer(story) {
    const modal = document.getElementById('story-viewer-modal');
    if (!modal || !story) return;
    document.getElementById('story-viewer-title').textContent = `${story.emoji || '📖'} ${story.title}`;
    const stepsEl = document.getElementById('story-viewer-steps');
    stepsEl.innerHTML = (story.steps || []).map((st, idx) => `
      <div class="story-step-item"><b>${idx + 1}.</b> ${st.emoji || '⭐'} ${st.text}</div>
    `).join('');
    document.getElementById('btn-story-read').onclick = () => {
      const spoken = `${story.title}. ` + (story.steps || []).map((st, i) => `Step ${i + 1}: ${st.text}`).join('. ');
      sounds.playVoiceClip(null, spoken);
    };
    modal.classList.add('active');
  }
}

const routinesManager = new RoutinesManager();
