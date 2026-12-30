// Automated Verification Suite for Ausome Learner PH
const assert = require('assert');
const fs = require('fs');
const path = require('path');

// Mock localStorage for Node testing
const store = {};
global.localStorage = {
  getItem: k => store[k] || null,
  setItem: (k, v) => { store[k] = String(v); }
};

const { AUSOME_DATA } = require('../web/js/ausomeData.js');
const { FLEX_BRAIN_DATA } = require('../web/js/flexBrainData.js');
const { AusomeProfileManager } = require('../web/js/profiles.js');

console.log('🧪 Running Ausome Learner PH Verification Suite...');

// 1. Zero "SPED" terminology check across all web files
const webDir = path.join(__dirname, '..', 'web');
function walkFiles(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkFiles(p));
    else if (/\.(html|js|css)$/i.test(entry.name)) out.push(p);
  }
  return out;
}
walkFiles(webDir).forEach(fp => {
  const txt = fs.readFileSync(fp, 'utf-8');
  assert(!/\bsped\b/i.test(txt), `Forbidden "SPED" term found in ${fp}`);
});
console.log('  ✅ Zero "SPED" terminology verified across all web files!');

// 2. Data integrity (5 modules, 20 study cards, 75 questions, 24 AAC cards, 3 routines)
assert.strictEqual(AUSOME_DATA.modules.length, 5, 'Expected 5 learning modules');
assert.strictEqual(AUSOME_DATA.aacCards.length, 26, 'Expected 26 AAC cards');
assert.strictEqual(AUSOME_DATA.routines.length, 3, 'Expected 3 routines');

let totalCards = 0;
let totalQuestions = 0;
const qIds = new Set();
AUSOME_DATA.modules.forEach(m => {
  assert(m.studyCards.length === 4, `${m.id} must have 4 study cards`);
  assert(m.questions.length === 15, `${m.id} must have 15 questions`);
  totalCards += m.studyCards.length;
  totalQuestions += m.questions.length;
  m.questions.forEach(q => {
    assert(!qIds.has(q.id), `Duplicate question ID ${q.id}`);
    qIds.add(q.id);
    assert(q.options.includes(q.answer), `${q.id} options must include answer`);
    assert(q.hint && q.hint.length > 8, `${q.id} must have a hint`);
    assert(!q.hint.toLowerCase().includes('answer:'), `${q.id} hint must not spoil answer`);
    assert(q.explanation && q.explanation.length > 10, `${q.id} must have explanation`);
  });
});
console.log(`  ✅ Data verified: 5 modules, ${totalCards} Study Cards, ${totalQuestions} Questions, ${AUSOME_DATA.aacCards.length} AAC cards, 3 routines!`);

// 3. Dynamic Profile CRUD, Token Board & Backup/Restore
const pm = new AusomeProfileManager();
assert.strictEqual(pm.hasCompletedSetup(), false, 'First-run setup must start incomplete so Parent Setup opens first');
pm.completeSetup();
assert.strictEqual(pm.hasCompletedSetup(), true, 'Subsequent opens must go straight to Learner Home');
assert.strictEqual(pm.setParentPin('4321'), '4321', 'Parent PIN must support 4-digit PIN');

const starter = pm.getCurrentProfile();
assert.strictEqual(starter.sensory.theme, 'calm', 'Default sensory theme must be calm');
assert.strictEqual(starter.sensory.voiceEnabled, true, 'voiceEnabled default must be true');
assert.strictEqual(starter.sensory.sfxEnabled, true, 'sfxEnabled default must be true');
assert.strictEqual(starter.sessionLength, 5, 'Default session length must be 5');
assert.strictEqual(starter.aacMode, 'builder', 'Default AAC mode must be builder');
assert.strictEqual(starter.manualNext, false, 'Default manualNext must be false');
assert.strictEqual(starter.visibleModules.length, 5, 'All 5 modules visible by default');

pm.updateCurrentProfile({ aacMode: 'direct', manualNext: true, visibleModules: ['feelings', 'comm'], sensory: { voiceEnabled: false, sfxEnabled: false } });
assert.strictEqual(pm.getCurrentProfile().aacMode, 'direct');
assert.strictEqual(pm.getCurrentProfile().manualNext, true);
assert.strictEqual(pm.getCurrentProfile().visibleModules.length, 2);
assert.strictEqual(pm.getCurrentProfile().sensory.voiceEnabled, false);
assert.strictEqual(pm.getCurrentProfile().sensory.sfxEnabled, false);

// Daily routine persistence & 1-star-per-day guard
assert.strictEqual(pm.toggleRoutineStep('morning', 'm_1'), true);
assert.strictEqual(pm.isRoutineStepChecked('morning', 'm_1'), true);
assert.strictEqual(pm.claimRoutineStar('morning'), true, 'First claim today should award 1 star');
assert.strictEqual(pm.claimRoutineStar('morning'), false, 'Second claim same day must be blocked');

// Custom AAC photo, group, audioData & delete
const customCard = pm.addCustomAacCard('Water bottle', 'Tubig po', '💧', 'people', 'data:image/jpeg;base64,abc', 'data:audio/webm;base64,xyz');
assert(customCard && customCard.group === 'people' && customCard.photo.startsWith('data:image/jpeg') && customCard.audioData.startsWith('data:audio/webm'));
assert.strictEqual(pm.deleteCustomAacCard(customCard.id), true);

// Custom & hidden routine steps (with bilingual tagalog support)
const morningRoutine = AUSOME_DATA.routines.find(r => r.id === 'morning');
const baseLen = morningRoutine.steps.length;
const customStep = pm.addCustomRoutineStep('morning', 'Take Vitamins', 'Uminom ng bitamina', '💊');
assert(customStep && customStep.tagalog === 'Uminom ng bitamina' && pm.getEffectiveRoutineSteps(morningRoutine).length === baseLen + 1, 'Custom routine step must appear');
pm.toggleRoutineStepVisibility(morningRoutine.steps[0].id);
assert.strictEqual(pm.getEffectiveRoutineSteps(morningRoutine).length, baseLen, 'Hidden default step must be excluded');
pm.toggleRoutineStepVisibility(morningRoutine.steps[0].id);
const beforeOrder = pm.getEffectiveRoutineSteps(morningRoutine).map(s => s.id);
assert.strictEqual(pm.moveRoutineStep('morning', beforeOrder[1], -1, morningRoutine), true, 'moveRoutineStep should reorder steps');
assert.strictEqual(pm.getEffectiveRoutineSteps(morningRoutine)[0].id, beforeOrder[1], 'Moved step should now be first');
assert.strictEqual(pm.deleteCustomRoutineStep('morning', customStep.id), true, 'Custom routine step must delete cleanly');
assert.strictEqual(pm.getEffectiveRoutineSteps(morningRoutine).length, baseLen);

// Large Text, Helper Card, Social Stories & 7-Day Summary
pm.updateCurrentProfile({
  sensory: { largeText: true },
  helperCard: { caregiverName: 'Mom', caregiverPhone: '0917-000-1111', calmingTip: 'Quiet space' }
});
assert.strictEqual(pm.getCurrentProfile().sensory.largeText, true);
assert.strictEqual(pm.getCurrentProfile().helperCard.caregiverName, 'Mom');

const story = pm.addSocialStory('Haircut Day', '✂️', [{ emoji: '1️⃣', text: 'Sit calmly' }, { emoji: '2️⃣', text: 'Snip snip' }]);
assert(story && pm.getCurrentProfile().socialStories.length === 1);
assert.strictEqual(pm.deleteSocialStory(story.id), true);
assert.strictEqual(pm.getCurrentProfile().socialStories.length, 0);

const week = pm.getLast7DaysSummary();
assert.strictEqual(week.length, 7, '7-day summary must contain 7 days');
assert.strictEqual(pm.getLocalDateKey('2026-12-23T00:30:00+08:00'), '2026-12-23', 'Local date key must preserve local calendar date');

const child2 = pm.addProfile('Mateo', '🦕');
assert.strictEqual(pm.getAllProfiles().length, 2, 'Should support adding child profiles');
pm.awardStar(3);
assert.strictEqual(pm.getCurrentProfile().tokenBoard.starsEarned, 3, 'Token Board stars must increment');
pm.recordMood('calm', '🟢 Calm & Ready');
pm.recordCalmBreak();
pm.addParentNote('Focused well on Philippine coins!');
const summary = pm.buildTherapistSummaryText(AUSOME_DATA.modules);
assert(summary.includes('Mateo') && summary.includes('Token Board'), 'Therapist summary must include learner & Token Board');

const passport = pm.buildAusomePassportText();
assert(passport.includes('Mateo') && passport.includes('Communication Style') && !/\bsped\b/i.test(passport), 'Ausome Passport must include key fields and zero SPED terms');

const backup = pm.exportBackupJson();
assert(pm.deleteProfile(child2.id), 'Should allow deleting non-last profile');
assert.strictEqual(pm.getAllProfiles().length, 1);
pm.importBackupJson(backup);
assert.strictEqual(pm.getAllProfiles().length, 2, 'Backup restore must recover deleted profile');
console.log('  ✅ Dynamic profiles, Token Board, Backup/Restore & Therapist Summary verified!');

// 4. Android shell check
const manifestXml = fs.readFileSync(path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf-8');
assert(manifestXml.includes('android.permission.RECORD_AUDIO'), 'AndroidManifest must declare RECORD_AUDIO permission');
const mainAct = fs.readFileSync(path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'java', 'com', 'ausome', 'learner', 'MainActivity.java'), 'utf-8');
assert(mainAct.includes('package com.ausome.learner;'), 'MainActivity must use com.ausome.learner package');
assert(mainAct.includes('setMediaPlaybackRequiresUserGesture(false)'), 'MainActivity must enable WebView MP3 autoplay');
assert(mainAct.includes('AudioRecorderBridge') && mainAct.includes('"AndroidRecorder"'), 'MainActivity must register AndroidRecorder bridge');
console.log('  ✅ Android shell (com.ausome.learner + autoplay + AndroidRecorder) verified!');

// 5. Zero-Leak Bilingual Pronunciation Audit
const jobsPath = path.join(__dirname, 'voice-jobs.json');
assert(fs.existsSync(jobsPath), 'voice-jobs.json must exist');
const jobs = JSON.parse(fs.readFileSync(jobsPath, 'utf-8'));
const FORBIDDEN_TL = /\b(po|opo|salamat|paumanhin|pahinga|masyadong|maingay|tubig|gutom|masakit|tulong|tapos|sandali|masaya|kalmado|pagod|galit|takot|nabibigatan|malungkot|pagmamano|pahiram|tawiran|bumbero|tanod|pahingi|pakiabot|kuwento|mahimbing)\b/i;
const leaks = [];
jobs.forEach(j => {
  j.segments.forEach(seg => {
    if (seg.voice === 'en-PH-RosaNeural' && FORBIDDEN_TL.test(seg.text)) {
      leaks.push(`${j.id}: "${seg.text}"`);
    }
  });
});
assert.strictEqual(leaks.length, 0, `Tagalog words leaked into English voice:\n${leaks.slice(0, 10).join('\n')}`);
console.log(`  ✅ Zero-Leak Bilingual Audit PASSED across all ${jobs.length} voice jobs!`);

// 6. Zero Missing DOM IDs Audit
const htmlText = fs.readFileSync(path.join(webDir, 'index.html'), 'utf-8');
const jsFiles = walkFiles(path.join(webDir, 'js'));
const allIds = new Set([...htmlText.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
jsFiles.forEach(fp => {
  const js = fs.readFileSync(fp, 'utf-8');
  for (const m of js.matchAll(/\bid=['"]([^'"]+)['"]/g)) {
    allIds.add(m[1]);
  }
  for (const m of js.matchAll(/\.id\s*=\s*['"]([^'"]+)['"]/g)) {
    allIds.add(m[1]);
  }
});
const missingIds = [];
jsFiles.forEach(fp => {
  const js = fs.readFileSync(fp, 'utf-8');
  for (const m of js.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)) {
    if (!allIds.has(m[1])) missingIds.push(`${path.basename(fp)}: #${m[1]}`);
  }
});
assert.strictEqual(missingIds.length, 0, `Missing DOM IDs referenced in JS:\n${missingIds.join('\n')}`);
console.log(`  ✅ Zero Missing DOM IDs Audit PASSED across ${jsFiles.length} JS files!`);

// 7. iOS / iPad PWA Readiness Check
const manifestPath = path.join(webDir, 'manifest.webmanifest');
const swPath = path.join(webDir, 'sw.js');
assert(fs.existsSync(manifestPath), 'manifest.webmanifest must exist');
assert(fs.existsSync(swPath), 'sw.js must exist');
const pwaManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
assert(Array.isArray(pwaManifest.icons) && pwaManifest.icons.length >= 2, 'manifest must define PWA icons');
pwaManifest.icons.forEach(ic => {
  assert(fs.existsSync(path.join(webDir, ic.src)), `Missing PWA icon ${ic.src}`);
});
assert(fs.existsSync(path.join(webDir, 'assets', 'apple-touch-icon.png')), 'apple-touch-icon.png must exist');
assert(htmlText.includes('apple-mobile-web-app-capable') && htmlText.includes('manifest.webmanifest'), 'index.html must include Apple PWA meta tags & manifest link');
console.log('  ✅ iOS / iPad PWA readiness (manifest, icons, sw.js & Apple tags) verified!');

// 8. 90-Day Flexible Brain Journey Verification
assert.strictEqual(FLEX_BRAIN_DATA.phases.length, 3, 'Expected 3 Flexible Brain phases');
assert.strictEqual(FLEX_BRAIN_DATA.days.length, 90, 'Expected 90 unique Flexible Brain days');
const dayNums = new Set();
const dayTitles = new Set();
FLEX_BRAIN_DATA.days.forEach((d, i) => {
  assert.strictEqual(d.day, i + 1, `Day ${i + 1} number mismatch`);
  assert(!dayNums.has(d.day), `Duplicate day number ${d.day}`);
  assert(!dayTitles.has(d.title), `Duplicate day title ${d.title}`);
  dayNums.add(d.day);
  dayTitles.add(d.title);
  assert(d.image && fs.existsSync(path.join(webDir, d.image)), `Day ${d.day} missing image ${d.image}`);
  if (d.type === 'planb') {
    assert(Array.isArray(d.options) && d.options.length === 3, `Day ${d.day} planb must have 3 options`);
  } else if (d.type === 'traffic') {
    assert(Array.isArray(d.rounds) && d.rounds.length === 5, `Day ${d.day} traffic must have 5 rounds`);
  } else if (d.type === 'breath') {
    assert(d.breathsNeeded === 3 && d.revealEmoji && d.revealTitle, `Day ${d.day} breath must be valid`);
  } else {
    assert.fail(`Unknown day type ${d.type}`);
  }
});
assert.strictEqual(pm.getNextFlexBrainDay(), 1, 'Initial next Flexible Brain day must be 1');
const starsBefore = pm.getCurrentProfile().tokenBoard.starsEarned;
const fbRes1 = pm.completeFlexBrainDay(1);
assert.strictEqual(fbRes1.isFirstCompletion, true);
assert.strictEqual(pm.getCurrentProfile().tokenBoard.starsEarned, starsBefore + 1, 'First completion must award +1 star');
assert.strictEqual(pm.getNextFlexBrainDay(), 2, 'Next Flexible Brain day should advance to 2');
const fbRes2 = pm.completeFlexBrainDay(1);
assert.strictEqual(fbRes2.isFirstCompletion, false);
assert.strictEqual(pm.getCurrentProfile().tokenBoard.starsEarned, starsBefore + 1, 'Replay must not double-award star');
pm.completeFlexBrainDay(90);
assert.strictEqual(pm.getNextFlexBrainDay(), 1, 'Rotational Brain Gym must wrap from #90 back to #1');
assert(!/90-day\s*map/i.test(htmlText), 'index.html must not contain "90-Day Map"');
const swText = fs.readFileSync(swPath, 'utf-8');
assert(swText.includes('flexBrainData.js') && swText.includes('flexBrain.js'), 'sw.js must cache flexBrainData.js and flexBrain.js');

// Auto-read toggle & Reset Child Progress
assert.strictEqual(pm.getCurrentProfile().sensory.autoRead, true, 'Default autoRead must be true');
pm.addCustomAacCard('Taho', 'Taho po', '🍮', 'needs');
pm.resetCurrentChildProgress();
assert.strictEqual(pm.getCurrentProfile().tokenBoard.starsEarned, 0, 'Reset progress must clear stars');
assert.strictEqual(pm.getCurrentProfile().flexBrainTotalDone, 0, 'Reset progress must clear Brain Gym total');
assert.strictEqual(pm.getCurrentProfile().customAacCards.length, 1, 'Reset progress must keep custom AAC cards');
console.log('  ✅ Rotational Flexible Brain Gym, Auto-Read toggle & Reset Progress verified!');
