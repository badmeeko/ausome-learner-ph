// Quick-Speak Talk Board (AAC with Fitzgerald Key Colors + Sentence Strip + Custom Parent Cards)
class TalkBoardManager {
  constructor() {
    this.activeGroup = 'all';
    this.strip = []; // { id, emoji, label, tagalog, spokenEn, spokenTl, audioData }
    this.lastTapId = null;
    this.lastTapTime = 0;
    this.lastStripActivityMs = 0;
  }

  setGroup(group) {
    this.activeGroup = group || 'all';
    sounds.playClick();
    this.render();
  }

  addToStrip(card) {
    const p = profileManager.getCurrentProfile();
    if (p.aacMode === 'direct') {
      // Direct-Speak Mode: 1 tap = speak immediately, no sentence strip clutter
      this.speakCard(card);
      return;
    }
    const now = Date.now();
    // Anti-stimming duplicate guard: ignore repeated taps of the same card within 1.5s
    if (this.lastTapId === card.id && (now - this.lastTapTime) < 1500) {
      this.speakCard(card);
      return;
    }
    this.lastTapId = card.id;
    this.lastTapTime = now;
    if (this.strip.length >= 6) return;
    this.strip.push(card);
    this.lastStripActivityMs = Date.now();
    this.renderStrip();
    this.speakCard(card);
  }

  speakCard(card) {
    if (card && card.audioData) {
      sounds.playDataUrl(card.audioData, card.spokenEn || card.label);
      return;
    }
    const p = profileManager.getCurrentProfile();
    const isBilingual = p.languageMode === 'bilingual';
    const clipId = card.id.startsWith('custom_')
      ? null
      : (isBilingual ? `aac_${card.id}` : `aac_en_${card.id}`);
    const fallback = isBilingual && card.tagalog ? `${card.spokenEn} ${card.tagalog}` : (card.spokenEn || card.label);
    sounds.playVoiceClip(clipId, fallback);
  }

  speakStrip() {
    if (!this.strip.length) return;
    this.lastStripActivityMs = Date.now();
    const p = profileManager.getCurrentProfile();
    const isBilingual = p.languageMode === 'bilingual';
    const items = this.strip.map(c => ({
      audioData: c.audioData || '',
      clipId: c.id.startsWith('custom_')
        ? null
        : (isBilingual ? `aac_${c.id}` : `aac_en_${c.id}`),
      fallbackText: isBilingual && c.tagalog ? `${c.spokenEn || c.label} ${c.tagalog}` : (c.spokenEn || c.label)
    }));
    sounds.playClipSequence(items);
  }

  undoStrip() {
    this.strip.pop();
    this.lastStripActivityMs = this.strip.length ? Date.now() : 0;
    sounds.playClick();
    this.renderStrip();
  }

  clearStrip() {
    this.strip = [];
    this.lastStripActivityMs = 0;
    sounds.stopSpeaking();
    sounds.playClick();
    this.renderStrip();
  }

  renderStrip() {
    const el = document.getElementById('aac-strip-items');
    if (!el) return;
    if (!this.strip.length) {
      el.innerHTML = '<span style="color:#64748b; font-size:14px;">Tap cards below to build a sentence or speak right away!</span>';
      return;
    }
    el.innerHTML = this.strip.map(c => `
      <div class="aac-strip-pill aac-grp-${c.group || 'needs'}">
        <span>${c.emoji}</span>
        <span>${c.label}</span>
      </div>
    `).join('');
  }

  render() {
    if (this.strip.length > 0 && this.lastStripActivityMs && (Date.now() - this.lastStripActivityMs) > 300000) {
      this.strip = [];
      this.lastStripActivityMs = 0;
    }
    const p = profileManager.getCurrentProfile();
    const stripCard = document.getElementById('aac-strip-card');
    if (stripCard) {
      stripCard.style.display = p.aacMode === 'direct' ? 'none' : 'block';
    }
    const allCards = [...AUSOME_DATA.aacCards, ...(p.customAacCards || [])];
    const filtered = this.activeGroup === 'all'
      ? allCards
      : allCards.filter(c => c.group === this.activeGroup);

    document.querySelectorAll('.aac-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.group === this.activeGroup);
    });

    const grid = document.getElementById('aac-cards-grid');
    if (!grid) return;
    grid.innerHTML = '';

    filtered.forEach(card => {
      const btn = document.createElement('button');
      btn.className = `aac-card aac-grp-${card.group || 'needs'}`;
      const subHtml = (p.languageMode === 'bilingual' && card.tagalog)
        ? `<div class="aac-tl">${card.tagalog}</div>`
        : '';
      const iconHtml = card.photo
        ? `<img src="${card.photo}" class="aac-photo" alt="${card.label}">`
        : `<div class="aac-emoji">${card.emoji}</div>`;
      btn.innerHTML = `
        ${iconHtml}
        <div class="aac-en">${card.label}</div>
        ${subHtml}
      `;
      btn.onclick = () => this.addToStrip(card);
      grid.appendChild(btn);
    });

    this.renderStrip();
  }
}

const talkBoard = new TalkBoardManager();
