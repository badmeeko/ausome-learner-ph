import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = 'C:\\Users\\Meeko\\ausome-learner-app\\marketing';
const PORT = 9229;

const sleep = ms => new Promise(r => setTimeout(r, ms));

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalJS(expression) {
    const res = await this.send('Runtime.evaluate', { expression, returnByValue: true });
    return res?.result?.value;
  }
  async shot(filename) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT_DIR, filename), Buffer.from(data, 'base64'));
    console.log('Saved', filename);
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const userDataDir = path.join(OUT_DIR, '.chrome-prof');
  fs.mkdirSync(userDataDir, { recursive: true });

  const proc = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=412,860',
    '--force-device-scale-factor=2',
    'http://localhost:8090'
  ], { stdio: 'ignore' });

  let targets = null;
  for (let i = 0; i < 25; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json`);
      targets = await r.json();
      if (targets && targets.length) break;
    } catch {}
    await sleep(300);
  }
  const pageTarget = targets.find(t => t.type === 'page') || targets[0];
  const cdp = new CDP(pageTarget.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 412,
    height: 860,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(700);

  // Seed realistic profile state for Mateo
  await cdp.evalJS(`(() => {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    const today = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    const state = {
      hasCompletedSetup: true,
      parentPin: '',
      activeId: 'child_mateo',
      profiles: [{
        id: 'child_mateo',
        name: 'Mateo',
        avatar: '🦕',
        languageMode: 'bilingual',
        sessionLength: 5,
        masteryTarget: 80,
        aacMode: 'builder',
        manualNext: false,
        visibleModules: ['feelings', 'social', 'safety', 'comm', 'money'],
        sensory: { theme: 'calm', reduceMotion: true, gentleSounds: true, voiceEnabled: false, sfxEnabled: false, focusMode: false, largeText: false, speechRate: 0.90 },
        helperCard: { caregiverName: 'Mom', caregiverPhone: '0917-555-0192', calmingTip: 'Please speak softly and give me a quiet moment.' },
        tokenBoard: { starsEarned: 3, starGoal: 5, rewardName: '15 mins Favorite Play Time', rewardEmoji: '🎁', rewardPhoto: '', totalRedeemed: 2 },
        moduleStats: {
          feelings: { studied: true, sessions: 4, bestPct: 100, confidence: 'Confident' },
          social:   { studied: true, sessions: 3, bestPct: 80,  confidence: 'Confident' },
          safety:   { studied: true, sessions: 2, bestPct: 80,  confidence: 'Growing' },
          comm:     { studied: true, sessions: 3, bestPct: 100, confidence: 'Confident' },
          money:    { studied: false, sessions: 1, bestPct: 60, confidence: 'Growing' }
        },
        moodLogs: [{ mood: 'calm', label: '🟢 Calm & Ready', ts: new Date().toISOString() }],
        calmBreaksUsed: 2,
        calmBreakDays: { [today]: 1 },
        customAacCards: [
          { id: 'custom_1', group: 'people', emoji: '👵', label: 'Lola', tagalog: 'Lola po', photo: '', audioData: 'data:audio/mp4;base64,AAA' }
        ],
        customRoutineSteps: { morning: [], afterschool: [], bedtime: [] },
        hiddenRoutineSteps: [],
        routineStepOrder: { morning: [], afterschool: [], bedtime: [] },
        socialStories: [
          { id: 'story_1', title: 'Haircut Day', emoji: '✂️', steps: [{ emoji: '1️⃣', text: 'Sit calmly with headphones.' }, { emoji: '2️⃣', text: 'Gentle snip snip.' }, { emoji: '3️⃣', text: 'All done & treat!' }] },
          { id: 'story_2', title: 'Going to a Noisy Mall', emoji: '🛍️', steps: [{ emoji: '1️⃣', text: 'Hold Mom hand.' }, { emoji: '2️⃣', text: 'Calm Break anytime.' }, { emoji: '3️⃣', text: 'Go home calmly.' }] }
        ],
        routineLogs: { [today]: { checked: { morning_m_1: true }, claimed: {} } },
        parentNotes: [],
        createdAt: new Date().toISOString()
      }]
    };
    localStorage.setItem('ausome_learner_profiles_v1', JSON.stringify(state));
  })()`);

  await cdp.send('Page.reload', { ignoreCache: true });
  await sleep(900);
  await cdp.shot('shot-home.png');

  // 2. Talk Board with populated sentence strip
  await cdp.evalJS(`(() => {
    document.getElementById('nav-talk').click();
    const cards = [...AUSOME_DATA.aacCards];
    const want = cards.find(c => /want/i.test(c.label)) || cards[0];
    const water = cards.find(c => /water/i.test(c.label)) || cards[1];
    const please = cards.find(c => /please/i.test(c.label)) || cards[2];
    talkBoard.strip = [want, water, please];
    talkBoard.render();
    talkBoard.renderStrip();
  })()`);
  await sleep(400);
  await cdp.shot('shot-aac.png');

  // 3. Visual Daily Routines (NEXT highlight + Social Stories)
  await cdp.evalJS(`(() => {
    document.getElementById('nav-routines').click();
    window.scrollTo(0, 120);
  })()`);
  await sleep(400);
  await cdp.shot('shot-routines.png');

  // 4. Calm-Down Corner modal
  await cdp.evalJS(`(() => {
    document.getElementById('btn-calm-corner').click();
  })()`);
  await sleep(450);
  await cdp.shot('shot-calm.png');

  cdp.close();
  proc.kill();
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
