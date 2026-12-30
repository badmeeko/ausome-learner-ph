// Exports all spoken scripts for Ausome Learner PH (Study Cards, Questions, Hints, Explanations,
// Talk Board AAC cards, Routines, Calm prompts, and deduplicated per-choice Tap-to-Hear clips!)
// Ensures EVERY Tagalog word/phrase is spoken natively by fil-PH-BlessicaNeural!
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { AUSOME_DATA } = require('../web/js/ausomeData.js');
const { FLEX_BRAIN_DATA } = require('../web/js/flexBrainData.js');

const VOICE_EN = 'en-PH-RosaNeural';
const VOICE_TL = 'fil-PH-BlessicaNeural';

const TAGALOG_WORDS = [
  'po', 'opo', 'salamat', 'paumanhin', 'pahinga', 'muna', 'masyadong', 'maingay',
  'tubig', 'gutom', 'masakit', 'tulong', 'tapos', 'gusto', 'tigil', 'sandali',
  'lang', 'laro', 'tayo', 'kain', 'tulog', 'tara', 'tingnan', 'masaya', 'kalmado',
  'pagod', 'galit', 'takot', 'nabibigatan', 'hindi', 'malungkot', 'lolo', 'lola',
  'mano', 'pagmamano', 'pahiram', 'tawiran', 'bumbero', 'barangay', 'tanod',
  'guro', 'pahingi', 'pakiabot', 'kutsara', 'magandang', 'umaga', 'hapon', 'gabi',
  'bisita', 'mahinang', 'boses', 'pandesal', 'sari-sari', 'gising', 'mag-inat',
  'almusal', 'meryenda', 'kuwento', 'mahimbing', 'ako', 'na'
];

const SORTED_TL = [...TAGALOG_WORDS].sort((a, b) => b.length - a.length);
const TAGALOG_WORD_RE = new RegExp(`\\b(?:${SORTED_TL.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'i');
const UNQUOTED_TL_RE = new RegExp(`(\\b(?:Pahinga muna po|Masyadong maingay|Tubig po|CR po|Tulong po|Masakit po|Tapos na po|Salamat po|Paumanhin po|Pahingi po|Pakiabot po|Sandali lang po|Mano po|Magandang umaga po|Po at Opo|${SORTED_TL.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b)`, 'gi');
const QUOTED_PARTICLE_RE = /^(po|opo|na|ako|cr)$/i;

function formatForSpeech(rawText) {
  if (!rawText) return '';
  return String(rawText)
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ')
    .replace(/₱\s*(\d[\d,]*)/g, '$1 pesos')
    .replace(/(\d+)\s*¢/g, '$1 centavos')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitBilingualSentence(sentence, endPause = 0.45) {
  const clean = formatForSpeech(sentence);
  if (!clean) return [];

  const tokenRe = /"([^"]+)"|\(([^)]+)\)/g;
  const rawParts = [];
  let lastIdx = 0;
  let m;

  while ((m = tokenRe.exec(clean)) !== null) {
    if (m.index > lastIdx) rawParts.push({ text: clean.slice(lastIdx, m.index), voice: VOICE_EN });
    const inner = (m[1] !== undefined ? m[1] : m[2]).trim();
    if (TAGALOG_WORD_RE.test(inner) || QUOTED_PARTICLE_RE.test(inner)) {
      rawParts.push({ text: inner, voice: VOICE_TL });
    } else {
      rawParts.push({ text: inner, voice: VOICE_EN });
    }
    lastIdx = tokenRe.lastIndex;
  }
  if (lastIdx < clean.length) rawParts.push({ text: clean.slice(lastIdx), voice: VOICE_EN });

  const fineParts = [];
  rawParts.forEach(part => {
    if (part.voice === VOICE_TL) { fineParts.push(part); return; }
    part.text.split(UNQUOTED_TL_RE).forEach(ch => {
      const trimmed = ch.replace(/^[\s,;:]+|[\s,;]+$/g, '').trim();
      if (!trimmed || /^[.,!?;:'"()\-]+$/.test(trimmed)) return;
      if (TAGALOG_WORD_RE.test(trimmed) && trimmed.replace(UNQUOTED_TL_RE, '').replace(/[^a-zA-Z]/g, '') === '') {
        fineParts.push({ text: trimmed, voice: VOICE_TL });
      } else {
        fineParts.push({ text: trimmed, voice: VOICE_EN });
      }
    });
  });

  const merged = [];
  fineParts.forEach(p => {
    const t = p.text.replace(/\s+/g, ' ').trim();
    if (!t || /^[.,!?;:'"()\-]+$/.test(t)) return;
    if (merged.length && merged[merged.length - 1].voice === p.voice) {
      merged[merged.length - 1].text += (p.voice === VOICE_TL ? ', ' : ' ') + t;
    } else {
      merged.push({ text: t, voice: p.voice, pauseAfter: 0.07 });
    }
  });
  if (merged.length) merged[merged.length - 1].pauseAfter = endPause;
  return merged;
}

function splitSegments(rawArr) {
  const out = [];
  rawArr.forEach(item => {
    if (!item) return;
    const isObj = typeof item === 'object' && item !== null && 'text' in item;
    const rawStr = isObj ? item.text : item;
    const voice = (isObj && item.voice) ? item.voice : VOICE_EN;
    const explicitPause = (isObj && typeof item.pauseAfter === 'number') ? item.pauseAfter : null;

    const clean = formatForSpeech(rawStr);
    if (!clean) return;
    const sentences = clean.split(/(?<=[.!?])\s+/).map(p => p.trim()).filter(Boolean);
    sentences.forEach((sent, idx) => {
      const isLast = idx === sentences.length - 1;
      const pauseAfter = (isLast && explicitPause !== null) ? explicitPause : 0.45;
      if (voice === VOICE_EN) {
        splitBilingualSentence(sent, pauseAfter).forEach(s => out.push(s));
      } else {
        out.push({ text: sent, voice, pauseAfter });
      }
    });
  });
  return out;
}

const jobs = [];
const optionAudioMap = {};
const seenOptHash = new Set();

// 1. Modules: Study Cards + Questions + Hints + Explanations + Deduplicated Option Clips
AUSOME_DATA.modules.forEach(mod => {
  mod.studyCards.forEach((card, idx) => {
    jobs.push({ id: `card_${mod.id}_${idx}`, segments: splitSegments(card.spokenSteps || [card.title]) });
  });

  mod.questions.forEach(q => {
    const qSegs = [{ text: q.prompt, voice: VOICE_EN, pauseAfter: 0.35 }];
    if (q.englishHelper && q.englishHelper.toLowerCase() !== q.prompt.toLowerCase()) {
      qSegs.push({ text: q.englishHelper, voice: VOICE_EN, pauseAfter: 0.40 });
    }
    jobs.push({ id: `${q.id}_q`, segments: splitSegments(qSegs) });
    jobs.push({ id: `${q.id}_hint`, segments: splitSegments([q.hint]) });
    jobs.push({ id: `${q.id}_exp`, segments: splitSegments([`Good try! ${q.explanation}`]) });

    q.options.forEach(opt => {
      const h = 'opt_' + crypto.createHash('md5').update(opt).digest('hex').slice(0, 10);
      optionAudioMap[opt] = h;
      if (!seenOptHash.has(h)) {
        seenOptHash.add(h);
        jobs.push({ id: h, segments: splitSegments([opt]) });
      }
    });
  });
});

// 2. AAC Talk Board Cards (Bilingual + English-only variant)
AUSOME_DATA.aacCards.forEach(c => {
  const segs = [{ text: c.spokenEn || c.label, voice: VOICE_EN, pauseAfter: 0.20 }];
  if (c.spokenTl || c.tagalog) segs.push({ text: c.spokenTl || c.tagalog, voice: VOICE_TL, pauseAfter: 0.35 });
  jobs.push({ id: `aac_${c.id}`, segments: splitSegments(segs) });
  jobs.push({ id: `aac_en_${c.id}`, segments: [{ text: c.spokenEn || c.label, voice: VOICE_EN, pauseAfter: 0.30 }] });
});

// 3. Routines (Bilingual + English-only variant)
AUSOME_DATA.routines.forEach(r => {
  r.steps.forEach(st => {
    const segs = [{ text: st.spokenEn || st.title, voice: VOICE_EN, pauseAfter: 0.20 }];
    if (st.spokenTl || st.tagalog) segs.push({ text: st.spokenTl || st.tagalog, voice: VOICE_TL, pauseAfter: 0.35 });
    jobs.push({ id: `routine_${st.id}`, segments: splitSegments(segs) });
    jobs.push({ id: `routine_en_${st.id}`, segments: [{ text: st.spokenEn || st.title, voice: VOICE_EN, pauseAfter: 0.30 }] });
  });
});

// 4. Calm & Timer System Prompts
jobs.push({ id: 'sys_breathe_guide', segments: splitSegments(['Let us take a slow calm breath together. Breathe in, hold gently, and breathe out.']) });
jobs.push({ id: 'sys_grounding', segments: splitSegments(['Look around calmly. Notice 5 things you can see, 4 things you can touch, 3 sounds you hear, 2 smells, and 1 deep breath. You are safe.']) });
jobs.push({ id: 'sys_timer_1min', segments: splitSegments(['Almost done! One minute left.']) });
jobs.push({ id: 'sys_timer_done', segments: splitSegments(['Time is up! Great job switching to what comes next.']) });

// 5. Flexible Brain Gym (90 Activities + Shared Feedback + Plan A->B Card)
FLEX_BRAIN_DATA.days.forEach(d => {
  const enSegs = splitSegments([
    { text: d.title, voice: VOICE_EN, pauseAfter: 0.30 },
    { text: d.prompt, voice: VOICE_EN, pauseAfter: 0.40 }
  ]);
  jobs.push({ id: `flex_en_${d.day}_q`, segments: enSegs });

  const biSegs = [...enSegs];
  if (d.tagalogHelper) {
    const cleanTl = formatForSpeech(d.tagalogHelper);
    if (cleanTl) biSegs.push({ text: cleanTl, voice: VOICE_TL, pauseAfter: 0.40 });
  }
  jobs.push({ id: `flex_${d.day}_q`, segments: biSegs });

  if (d.type === 'planb') {
    jobs.push({ id: `flex_${d.day}_ok`, segments: splitSegments([{ text: d.praise, voice: VOICE_EN, pauseAfter: 0.40 }]) });
    (d.options || []).forEach(opt => {
      const h = 'opt_' + crypto.createHash('md5').update(opt).digest('hex').slice(0, 10);
      optionAudioMap[opt] = h;
      if (!seenOptHash.has(h)) {
        seenOptHash.add(h);
        jobs.push({ id: h, segments: splitSegments([opt]) });
      }
    });
  } else if (d.type === 'breath') {
    const okSegs = splitSegments([
      { text: d.revealTitle, voice: VOICE_EN, pauseAfter: 0.25 },
      { text: d.affirmationEn, voice: VOICE_EN, pauseAfter: 0.30 }
    ]);
    if (d.affirmationTl) {
      const cleanTl = formatForSpeech(d.affirmationTl);
      if (cleanTl) okSegs.push({ text: cleanTl, voice: VOICE_TL, pauseAfter: 0.40 });
    }
    jobs.push({ id: `flex_${d.day}_ok`, segments: okSegs });
  }
});

jobs.push({ id: 'flex_traffic_ok', segments: splitSegments(['Awesome flexible brain! You did a great job stopping and switching gears!']) });
jobs.push({ id: 'flex_sig_go', segments: splitSegments(['Green light! Tap to go!']) });
jobs.push({ id: 'flex_sig_red', segments: splitSegments(['Red light! Freeze your hands!']) });
jobs.push({ id: 'flex_sig_switch', segments: splitSegments(['Yellow switch! Tap the Star!']) });
jobs.push({ id: 'flex_sig_wiggle', segments: splitSegments(['Oops! Slippery brakes — calm hands until green!']) });
jobs.push({ id: 'flex_planb_coach', segments: splitSegments(['That one might feel stressful. Let us pick the calm Plan B choice!']) });
jobs.push({ id: 'planb_quick_0', segments: [{ text: 'Ask for Plan A tomorrow!', voice: VOICE_EN, pauseAfter: 0.20 }, { text: 'Bukas na lang!', voice: VOICE_TL, pauseAfter: 0.35 }] });
jobs.push({ id: 'planb_quick_1', segments: splitSegments(['Pick another color or choice today']) });
jobs.push({ id: 'planb_quick_2', segments: splitSegments(['Take a 2-minute quiet break first']) });
jobs.push({ id: 'planb_quick_3', segments: splitSegments(['Ask Mom or Dad for a calm hug']) });

fs.writeFileSync(path.join(__dirname, 'voice-jobs.json'), JSON.stringify(jobs, null, 2), 'utf-8');
fs.writeFileSync(path.join(__dirname, 'option-map.json'), JSON.stringify(optionAudioMap, null, 2), 'utf-8');
console.log(`Exported ${jobs.length} voice jobs (${seenOptHash.size} unique option clips)`);
