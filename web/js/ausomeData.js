// Ausome Learner PH — Original Philippine Home Support Data
// 24 Fitzgerald Key Talk Board Cards + 3 Visual Daily Routines (18 steps) + 5 Modules (20 Study Cards + 75 Original Questions)
// Neurodiversity-affirming, 100% original, bilingual Tagalog + English.

const AUSOME_DATA = {
  aacCards: [
    // NEEDS (Yellow)
    { id: 'need_break', group: 'needs', emoji: '🫧', label: 'I need a break', tagalog: 'Pahinga muna po', spokenEn: 'I need a break.', spokenTl: 'Pahinga muna po.' },
    { id: 'need_loud', group: 'needs', emoji: '🙉', label: 'Too loud', tagalog: 'Masyadong maingay', spokenEn: 'It is too loud.', spokenTl: 'Masyadong maingay.' },
    { id: 'need_water', group: 'needs', emoji: '💧', label: 'Water please', tagalog: 'Tubig po', spokenEn: 'Water please.', spokenTl: 'Tubig po.' },
    { id: 'need_cr', group: 'needs', emoji: '🚽', label: 'Toilet please', tagalog: 'CR po', spokenEn: 'Toilet please.', spokenTl: 'CR po.' },
    { id: 'need_hungry', group: 'needs', emoji: '🍚', label: 'I am hungry', tagalog: 'Gutom na po ako', spokenEn: 'I am hungry.', spokenTl: 'Gutom na po ako.' },
    { id: 'need_hurts', group: 'needs', emoji: '🩹', label: 'It hurts', tagalog: 'Masakit po', spokenEn: 'It hurts.', spokenTl: 'Masakit po.' },
    { id: 'need_help', group: 'needs', emoji: '🤝', label: 'Help please', tagalog: 'Tulong po', spokenEn: 'Help please.', spokenTl: 'Tulong po.' },
    { id: 'need_done', group: 'needs', emoji: '✅', label: 'All done', tagalog: 'Tapos na po', spokenEn: 'All done.', spokenTl: 'Tapos na po.' },

    // ACTIONS (Green)
    { id: 'act_want', group: 'actions', emoji: '🙋', label: 'I want', tagalog: 'Gusto ko po ng', spokenEn: 'I want', spokenTl: 'Gusto ko po.' },
    { id: 'act_stop', group: 'actions', emoji: '✋', label: 'Stop please', tagalog: 'Tigil po muna', spokenEn: 'Stop please.', spokenTl: 'Tigil po muna.' },
    { id: 'act_wait', group: 'actions', emoji: '⏳', label: 'Wait', tagalog: 'Sandali lang po', spokenEn: 'Wait.', spokenTl: 'Sandali lang po.' },
    { id: 'act_play', group: 'actions', emoji: '🧸', label: 'Play', tagalog: 'Laro tayo', spokenEn: 'Let us play.', spokenTl: 'Laro tayo.' },
    { id: 'act_eat', group: 'actions', emoji: '🍽️', label: 'Eat', tagalog: 'Kain na', spokenEn: 'Eat.', spokenTl: 'Kain na.' },
    { id: 'act_sleep', group: 'actions', emoji: '😴', label: 'Rest / Sleep', tagalog: 'Tulog na', spokenEn: 'Sleep.', spokenTl: 'Tulog na.' },
    { id: 'act_go', group: 'actions', emoji: '🚶', label: 'Let us go', tagalog: 'Tara na', spokenEn: 'Let us go.', spokenTl: 'Tara na.' },
    { id: 'act_look', group: 'actions', emoji: '👀', label: 'Look', tagalog: 'Tingnan mo', spokenEn: 'Look.', spokenTl: 'Tingnan mo.' },

    // FEELINGS (Blue)
    { id: 'feel_happy', group: 'feelings', emoji: '😊', label: 'I feel happy', tagalog: 'Masaya ako', spokenEn: 'I feel happy.', spokenTl: 'Masaya ako.' },
    { id: 'feel_calm', group: 'feelings', emoji: '😌', label: 'I feel calm', tagalog: 'Kalmado ako', spokenEn: 'I feel calm.', spokenTl: 'Kalmado ako.' },
    { id: 'feel_tired', group: 'feelings', emoji: '🥱', label: 'I feel tired', tagalog: 'Pagod na ako', spokenEn: 'I feel tired.', spokenTl: 'Pagod na ako.' },
    { id: 'feel_angry', group: 'feelings', emoji: '😠', label: 'I feel angry', tagalog: 'Galit ako', spokenEn: 'I feel angry.', spokenTl: 'Galit ako.' },
    { id: 'feel_scared', group: 'feelings', emoji: '😨', label: 'I feel scared', tagalog: 'Takot ako', spokenEn: 'I feel scared.', spokenTl: 'Takot ako.' },
    { id: 'feel_overwhelmed', group: 'feelings', emoji: '😵‍💫', label: 'Overwhelmed', tagalog: 'Nabibigatan ako', spokenEn: 'I feel overwhelmed.', spokenTl: 'Nabibigatan ako.' },

    // POLITE PH (Pink)
    { id: 'pol_yes', group: 'polite', emoji: '👍', label: 'Yes', tagalog: 'Opo', spokenEn: 'Yes.', spokenTl: 'Opo.' },
    { id: 'pol_no', group: 'polite', emoji: '🙅', label: 'No thank you', tagalog: 'Hindi po', spokenEn: 'No thank you.', spokenTl: 'Hindi po.' },
    { id: 'pol_thanks', group: 'polite', emoji: '💛', label: 'Thank you', tagalog: 'Salamat po', spokenEn: 'Thank you.', spokenTl: 'Salamat po.' },
    { id: 'pol_sorry', group: 'polite', emoji: '🙏', label: 'Sorry', tagalog: 'Paumanhin po', spokenEn: 'I am sorry.', spokenTl: 'Paumanhin po.' }
  ],

  routines: [
    {
      id: 'morning',
      title: 'Morning Routine',
      emoji: '☀️',
      color: '#d97706',
      steps: [
        { id: 'm_1', emoji: '🛏️', title: 'Wake up & stretch', tagalog: 'Gising na at mag-inat', spokenEn: 'Wake up and stretch.', spokenTl: 'Gising na at mag-inat.' },
        { id: 'm_2', emoji: '🚽', title: 'Use the toilet', tagalog: 'Gumamit ng CR', spokenEn: 'Use the toilet.', spokenTl: 'Gumamit ng CR.' },
        { id: 'm_3', emoji: '🪥', title: 'Brush teeth & wash face', tagalog: 'Magsipilyo at maghilamos', spokenEn: 'Brush your teeth and wash your face.', spokenTl: 'Magsipilyo at maghilamos.' },
        { id: 'm_4', emoji: '👕', title: 'Put on clean clothes', tagalog: 'Magsuot ng malinis na damit', spokenEn: 'Put on clean clothes.', spokenTl: 'Magsuot ng malinis na damit.' },
        { id: 'm_5', emoji: '🍳', title: 'Eat breakfast & drink water', tagalog: 'Kumain ng almusal at uminom ng tubig', spokenEn: 'Eat breakfast and drink water.', spokenTl: 'Kumain ng almusal at uminom ng tubig.' },
        { id: 'm_6', emoji: '🎒', title: 'Ready for the day!', tagalog: 'Handa na para sa araw!', spokenEn: 'Ready for the day!', spokenTl: 'Handa na!' }
      ]
    },
    {
      id: 'afterschool',
      title: 'After-School & Home Routine',
      emoji: '🏠',
      color: '#0f766e',
      steps: [
        { id: 'a_1', emoji: '👟', title: 'Put shoes & bag away', tagalog: 'Ilagay sa tamang lugar ang sapatos at bag', spokenEn: 'Put your shoes and bag away.', spokenTl: 'Ilagay sa tamang lugar ang sapatos at bag.' },
        { id: 'a_2', emoji: '🧼', title: 'Wash hands with soap', tagalog: 'Maghugas ng kamay gamit ang sabon', spokenEn: 'Wash your hands with soap.', spokenTl: 'Maghugas ng kamay gamit ang sabon.' },
        { id: 'a_3', emoji: '🥪', title: 'Have merienda & water', tagalog: 'Kumain ng meryenda at uminom ng tubig', spokenEn: 'Have a snack and water.', spokenTl: 'Kumain ng meryenda.' },
        { id: 'a_4', emoji: '🫧', title: 'Quiet sensory rest time', tagalog: 'Tahimik na pahinga muna', spokenEn: 'Take a quiet sensory rest.', spokenTl: 'Tahimik na pahinga muna.' },
        { id: 'a_5', emoji: '📚', title: 'Fun learning time', tagalog: 'Oras ng masayang pag-aaral', spokenEn: 'Time for fun learning.', spokenTl: 'Oras ng pag-aaral.' },
        { id: 'a_6', emoji: '🧸', title: 'Pack up toys when done', tagalog: 'Iligpit ang mga laruan', spokenEn: 'Pack up toys when done.', spokenTl: 'Iligpit ang mga laruan.' }
      ]
    },
    {
      id: 'bedtime',
      title: 'Bedtime Routine',
      emoji: '🌙',
      color: '#4f46e5',
      steps: [
        { id: 'b_1', emoji: '🚿', title: 'Warm bath or wash up', tagalog: 'Maligo o magpunas bago matulog', spokenEn: 'Take a warm bath or wash up.', spokenTl: 'Magpunas bago matulog.' },
        { id: 'b_2', emoji: '🩳', title: 'Wear cozy pajamas', tagalog: 'Magsuot ng komportableng pantulog', spokenEn: 'Wear cozy pajamas.', spokenTl: 'Magsuot ng pantulog.' },
        { id: 'b_3', emoji: '🪥', title: 'Brush teeth before bed', tagalog: 'Magsipilyo bago matulog', spokenEn: 'Brush teeth before bed.', spokenTl: 'Magsipilyo bago matulog.' },
        { id: 'b_4', emoji: '📖', title: 'Calm story or quiet song', tagalog: 'Kalmado na kuwento o awit', spokenEn: 'Listen to a calm story or quiet song.', spokenTl: 'Kalmado na kuwento.' },
        { id: 'b_5', emoji: '🤗', title: 'Say goodnight to family', tagalog: 'Magandang gabi po sa pamilya', spokenEn: 'Say goodnight to your family.', spokenTl: 'Magandang gabi po.' },
        { id: 'b_6', emoji: '😴', title: 'Lights low & sweet dreams', tagalog: 'Matulog nang mahimbing', spokenEn: 'Lights low and sweet dreams.', spokenTl: 'Matulog nang mahimbing.' }
      ]
    }
  ],

  modules: [
    // =========================================================================
    // MODULE 1: FEELINGS & REGULATION (4 Study Cards + 15 Questions)
    // =========================================================================
    {
      id: 'feelings',
      title: 'Feelings & Regulation',
      subtitle: 'Understanding emotions, calm breaks & sensory comfort',
      emoji: '💛',
      color: '#d97706',
      studyCards: [
        {
          lesson: 'Lesson 1 • Knowing Our Feelings',
          title: 'Every Feeling Is Okay!',
          emoji: '😊',
          spokenSteps: [
            { text: 'Lesson 1. Knowing our feelings. Every feeling is okay!', voice: 'en-PH-RosaNeural' },
            { text: 'Masaya', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means happy.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Malungkot', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means sad.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Galit', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means angry.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Takot', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means scared. Naming our feelings helps us feel safe!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-family.jpg" alt="Feelings" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                😊 <b>Masaya</b> = Happy • 😢 <b>Malungkot</b> = Sad<br>
                😠 <b>Galit</b> = Angry • 😨 <b>Takot</b> = Scared<br>
                💡 All feelings are okay! Using words or picture cards helps Mom and Dad understand you.
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 2 • Sensory Comfort',
          title: 'When Sounds or Lights Feel Too Big',
          emoji: '🎧',
          spokenSteps: [
            { text: 'Lesson 2. When sounds or lights feel too big, your body is telling you it needs comfort!', voice: 'en-PH-RosaNeural' },
            { text: 'You can cover your ears, put on headphones, move to a quiet corner, or say', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'Masyadong maingay.', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'which means It is too loud!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-story.jpg" alt="Quiet comfort" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🙉 <b>"Masyadong maingay"</b> = Too loud!<br>
                🎧 Wear headphones or move to a quiet spot.<br>
                🫧 Ask for a calm break anytime!
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 3 • Calm Breathing',
          title: 'Slow Breaths Help Our Body Reset',
          emoji: '🫧',
          spokenSteps: [
            { text: 'Lesson 3. Slow breaths help our body reset when we feel frustrated or wiggly.', voice: 'en-PH-RosaNeural' },
            { text: 'Breathe in slowly through your nose, hold gently, and breathe out like blowing a big soap bubble!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-kindness.jpg" alt="Calm breathing" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🌬️ <b>Breathe In</b> slowly (1, 2, 3, 4)<br>
                ⏸️ <b>Hold</b> gently (1, 2)<br>
                🫧 <b>Breathe Out</b> slowly like blowing a bubble!
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 4 • Asking for a Break',
          title: 'Using Calm Words & Waiting',
          emoji: '⏳',
          spokenSteps: [
            { text: 'Lesson 4. Asking for a break is a smart choice!', voice: 'en-PH-RosaNeural' },
            { text: 'You can tap your Break card or say', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'Pahinga muna po.', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'And while waiting, you can squeeze your hands or count slowly to five!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-steps.jpg" alt="Asking for a break" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🫧 <b>"Pahinga muna po"</b> = Break please<br>
                ⏳ <b>While Waiting:</b> Count 1 to 5, hug a pillow, or squeeze your hands gently!
              </div>
            </div>
          `
        }
      ],
      questions: [
        {
          id: 'feel_1', lesson: 'Feelings • Emotions',
          prompt: 'Which face shows someone feeling HAPPY (Masaya)?',
          englishHelper: 'Pick the happy emotion.',
          visualHtml: '<div class="q-story-badge">😊 You got your favorite snack!</div>',
          options: ['😊 Masaya (Happy)', '😢 Malungkot (Sad)', '😠 Galit (Angry)', '😨 Takot (Scared)'],
          answer: '😊 Masaya (Happy)',
          hint: 'Look for the big warm smile!',
          explanation: 'Masaya means happy! A big smile shows someone feels happy.'
        },
        {
          id: 'feel_2', lesson: 'Feelings • Emotions',
          prompt: 'Maya dropped her ice cream and tears are falling. How does she feel?',
          englishHelper: 'What emotion matches crying over dropped ice cream?',
          visualHtml: '<div class="q-story-badge">🍦😢 Dropped Ice Cream</div>',
          options: ['😢 Malungkot (Sad)', '😊 Masaya (Happy)', '🥱 Pagod (Tired)'],
          answer: '😢 Malungkot (Sad)',
          hint: 'When tears fall because something nice was lost, we feel...',
          explanation: 'Malungkot means sad. It is okay to feel sad and ask for a hug!'
        },
        {
          id: 'feel_3', lesson: 'Feelings • Sensory Comfort',
          prompt: 'The blender in the kitchen is very loud and hurts your ears. What is a safe choice?',
          englishHelper: 'What helps when a sound feels too loud?',
          visualHtml: '<div class="q-story-badge">🙉🔊 Loud Kitchen Sound</div>',
          options: ['🎧 Cover ears or move to a quiet room', '💥 Scream at the blender', '🪑 Throw a chair'],
          answer: '🎧 Cover ears or move to a quiet room',
          hint: 'Pick the choice that protects your ears and keeps everyone safe.',
          explanation: 'Covering your ears, wearing headphones, or moving to a quiet room keeps you safe and comfortable!'
        },
        {
          id: 'feel_4', lesson: 'Feelings • Asking for a Break',
          prompt: 'You feel tired during homework and your brain feels full. What can you say or tap?',
          englishHelper: 'How do you ask for a calm rest?',
          visualHtml: '<div class="q-story-badge">📚😵‍💫 Brain Feels Full</div>',
          options: ['🫧 "Pahinga muna po" (Break please)', '😤 Rip the paper', '🏃 Run outside alone'],
          answer: '🫧 "Pahinga muna po" (Break please)',
          hint: 'Use your calm words or Talk Board card to ask for a short rest!',
          explanation: 'Saying "Pahinga muna po" (I need a break) lets Mom or Dad know you need a short reset!'
        },
        {
          id: 'feel_5', lesson: 'Feelings • Calm Breathing',
          prompt: 'When you feel angry (galit), what helps your body cool down safely?',
          englishHelper: 'Which calm-down tool helps when feeling angry?',
          visualHtml: '<div class="q-story-badge">😠➡️🫧 Cooling Down</div>',
          options: ['🫧 Take 3 slow bubble breaths', '👊 Hit your sibling', '🗣️ Shout loudly'],
          answer: '🫧 Take 3 slow bubble breaths',
          hint: 'Slow breathing sends a calm signal to your brain and heart.',
          explanation: 'Taking 3 slow bubble breaths helps your heart slow down and keeps everyone safe!'
        },
        {
          id: 'feel_6', lesson: 'Feelings • Sensory Comfort',
          prompt: 'What does "Masyadong maingay" mean in English?',
          englishHelper: 'Translate the Tagalog phrase "Masyadong maingay".',
          visualHtml: '<div class="q-story-badge">🙉 Masyadong maingay</div>',
          options: ['It is too loud', 'It is time to eat', 'I am happy'],
          answer: 'It is too loud',
          hint: '"Maingay" means noisy or loud!',
          explanation: 'Masyadong maingay means "It is too loud!" Saying it helps adults lower the volume.'
        },
        {
          id: 'feel_7', lesson: 'Feelings • Waiting',
          prompt: 'You are waiting for your turn on the slide. What is a helpful thing to do while waiting?',
          englishHelper: 'Pick a calm waiting strategy.',
          visualHtml: '<div class="q-story-badge">🛝⏳ Waiting in Line</div>',
          options: ['🔢 Count slowly 1 to 5', '🖐️ Push the kid in front', '😭 Lie on the ground'],
          answer: '🔢 Count slowly 1 to 5',
          hint: 'Counting quietly or holding a small fidget keeps waiting calm!',
          explanation: 'Counting slowly 1 to 5 helps pass the time calmly until it is your turn!'
        },
        {
          id: 'feel_8', lesson: 'Feelings • Personal Space',
          prompt: 'Your friend is sitting quietly and reading. How should we respect their personal space?',
          englishHelper: 'How do we respect someone\'s space?',
          visualHtml: '<div class="q-story-badge">📖🤝 Personal Space</div>',
          options: ['🪑 Sit comfortably beside without grabbing', '😝 Poke their face', '📚 Grab their book'],
          answer: '🪑 Sit comfortably beside without grabbing',
          hint: 'Keep hands to yourself so both of you feel comfortable.',
          explanation: 'Keeping an arm\'s length of gentle space helps friends feel safe around us!'
        },
        {
          id: 'feel_9', lesson: 'Feelings • Emotions',
          prompt: 'Thunder booms loudly outside and your heart beats fast. Which feeling is this?',
          englishHelper: 'Name the feeling during loud thunder.',
          visualHtml: '<div class="q-story-badge">⛈️💓 Loud Thunder</div>',
          options: ['😨 Takot (Scared)', '😊 Masaya (Happy)', '🍽️ Gutom (Hungry)'],
          answer: '😨 Takot (Scared)',
          hint: 'When something loud surprises us and makes us want a hug, we feel...',
          explanation: 'Takot means scared. Asking Mom or Dad for a hug or headphones helps!'
        },
        {
          id: 'feel_10', lesson: 'Feelings • Coping Choices',
          prompt: 'Which is a SAFE coping choice when your body feels wiggly and restless?',
          englishHelper: 'Pick a safe way to move wiggly energy.',
          visualHtml: '<div class="q-story-badge">🟡 Wiggly Energy</div>',
          options: ['🤸 Do 5 gentle wall pushes or stretches', '🪟 Bang on the glass window', '🐱 Pull the cat\'s tail'],
          answer: '🤸 Do 5 gentle wall pushes or stretches',
          hint: 'Stretching or pushing a sturdy wall gives safe movement without hurting anyone!',
          explanation: 'Gentle stretches or wall pushes help your muscles feel calm and ready!'
        },
        {
          id: 'feel_11', lesson: 'Feelings • Helping Others',
          prompt: 'Your classmate looks sad because their block tower fell. What is a kind thing to do?',
          englishHelper: 'How can you help a sad friend?',
          visualHtml: '<div class="q-story-badge">🧱😢 Fallen Tower</div>',
          options: ['🤝 Ask "Need help?" and rebuild together', '😂 Laugh at them', '🦶 Kick the blocks'],
          answer: '🤝 Ask "Need help?" and rebuild together',
          hint: 'Kind words and helping hands cheer up a friend!',
          explanation: 'Offering to help rebuild together shows kindness and friendship!'
        },
        {
          id: 'feel_12', lesson: 'Feelings • Body Signals',
          prompt: 'You feel grumpy and your tummy is rumbling. What might your body need?',
          englishHelper: 'Listen to what your body is telling you.',
          visualHtml: '<div class="q-story-badge">🍚💧 Body Check-In</div>',
          options: ['🥪 A healthy snack and water', '🔊 Louder music', '🏃 More running'],
          answer: '🥪 A healthy snack and water',
          hint: 'A rumbling tummy means hunger!',
          explanation: 'Sometimes grumpy feelings mean we are hungry or thirsty—drinking water and eating a snack helps!'
        },
        {
          id: 'feel_13', lesson: 'Feelings • Emotions',
          prompt: 'What does "Kalmado ako" mean in English?',
          englishHelper: 'Translate "Kalmado ako".',
          visualHtml: '<div class="q-story-badge">😌 Kalmado ako</div>',
          options: ['I feel calm', 'I feel hungry', 'I feel angry'],
          answer: 'I feel calm',
          hint: '"Kalmado" sounds just like the English word "calm"!',
          explanation: 'Kalmado ako means "I feel calm" — steady, peaceful, and ready!'
        },
        {
          id: 'feel_14', lesson: 'Feelings • Transitions',
          prompt: 'The transition timer rings: "Time is up for tablet." What is the calm next step?',
          englishHelper: 'What should you do when the timer finishes?',
          visualHtml: '<div class="q-story-badge">⏰✅ Timer Finished</div>',
          options: ['👍 Put the tablet down and check what is next', '😡 Hide the tablet', '😭 Cry for an hour'],
          answer: '👍 Put the tablet down and check what is next',
          hint: 'Checking your visual schedule shows what fun or calm thing comes next!',
          explanation: 'Putting the tablet down when the timer rings earns stars and makes switching smooth!'
        },
        {
          id: 'feel_15', lesson: 'Feelings • Self-Advocacy',
          prompt: 'The tag on your new shirt feels itchy on your neck. What is the best thing to do?',
          englishHelper: 'How do you solve an itchy shirt tag?',
          visualHtml: '<div class="q-story-badge">👕 Itchy Shirt Tag</div>',
          options: ['🗣️ Tell Mom or Dad so they can cut the tag or swap shirts', '😣 Scratch until it hurts', '✂️ Use sharp scissors alone'],
          answer: '🗣️ Tell Mom or Dad so they can cut the tag or swap shirts',
          hint: 'Ask a trusted adult for help so you stay safe and comfy!',
          explanation: 'Asking Mom or Dad to remove the itchy tag or pick a softer shirt keeps you comfortable and safe!'
        }
      ]
    },

    // =========================================================================
    // MODULE 2: KINDNESS & PH SOCIAL STORIES (4 Study Cards + 15 Questions)
    // =========================================================================
    {
      id: 'social',
      title: 'Kindness & PH Social Stories',
      subtitle: 'Filipino manners, Lolo & Lola, malls & making friends',
      emoji: '🤝',
      color: '#0f766e',
      studyCards: [
        {
          lesson: 'Lesson 1 • Polite Filipino Words',
          title: 'Saying Po, Opo & Salamat',
          emoji: '🙏',
          spokenSteps: [
            { text: 'Lesson 1. Polite Filipino words!', voice: 'en-PH-RosaNeural' },
            { text: 'We say', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'Po at Opo', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'when talking politely to elders, parents, and teachers.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'And we say', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'Salamat po', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'to say thank you!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-family.jpg" alt="Polite manners" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🙏 <b>Po / Opo</b> = Polite yes / respect to elders<br>
                💛 <b>Salamat po</b> = Thank you<br>
                🤝 <b>Pagmamano</b> = Gentle blessing with Lolo &amp; Lola
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 2 • Visiting Lolo & Lola',
          title: 'Family Gatherings at Your Own Pace',
          emoji: '👵',
          spokenSteps: [
            { text: 'Lesson 2. Visiting Lolo and Lola or family parties can be busy.', voice: 'en-PH-RosaNeural' },
            { text: 'You can greet them with a smile, a wave, or', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'Mano po.', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'And if the room gets too loud, it is okay to sit in a quiet spot with Mom or Dad!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-kindness.jpg" alt="Family visit" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                👋 Wave, smile, or <b>Mano po</b> to greet elders!<br>
                🛋️ Too busy? It is okay to take a quiet break with Mom or Dad.
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 3 • Sharing & Taking Turns',
          title: 'Playing Nicely With Others',
          emoji: '🧸',
          spokenSteps: [
            { text: 'Lesson 3. Playing nicely means taking turns and asking before borrowing.', voice: 'en-PH-RosaNeural' },
            { text: 'You can say "My turn next?" or', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'Pahiram po.', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'which means May I borrow this please!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-story.jpg" alt="Sharing toys" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                ⏳ <b>Take Turns:</b> Wait until a friend finishes, or use a timer!<br>
                🙋 <b>"Pahiram po"</b> = May I borrow please?
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 4 • Busy Places & Malls',
          title: 'Staying Calm in Busy Places',
          emoji: '🏬',
          spokenSteps: [
            { text: 'Lesson 4. Malls, grocery stores, and fiestas have bright lights and lots of people.', voice: 'en-PH-RosaNeural' },
            { text: 'Hold Mom or Dad\'s hand, wear your headphones if you like, and tell them if you need to step outside for quiet air!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-steps.jpg" alt="Mall safety" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🤝 Hold Mom or Dad\'s hand in busy places.<br>
                🎧 Bring headphones or a comfort toy if malls feel loud!
              </div>
            </div>
          `
        }
      ],
      questions: [
        {
          id: 'soc_1', lesson: 'Social • Polite Words',
          prompt: 'Lola hands you a warm pandesal. What is the polite Filipino thing to say?',
          englishHelper: 'What do you say to Grandma after receiving bread?',
          visualHtml: '<div class="q-story-badge">🥖👵 Lola gives pandesal</div>',
          options: ['💛 "Salamat po!"', '😠 "Go away!"', '😶 Throw it away'],
          answer: '💛 "Salamat po!"',
          hint: 'Which phrase means "Thank you" with polite respect?',
          explanation: '"Salamat po!" means "Thank you, Grandma!" — it is warm and polite.'
        },
        {
          id: 'soc_2', lesson: 'Social • Visiting Elders',
          prompt: 'You arrive at Lolo and Lola\'s house. What is a respectful way to greet them?',
          englishHelper: 'Pick a gentle, respectful greeting for grandparents.',
          visualHtml: '<div class="q-story-badge">🏡👴👵 Visiting Lolo & Lola</div>',
          options: ['🙏 Wave, smile, or do "Mano po"', '🙈 Hide under the table immediately', '📢 Yell loudly'],
          answer: '🙏 Wave, smile, or do "Mano po"',
          hint: 'A wave, smile, or Mano po shows love and respect at your own comfort level!',
          explanation: 'Waving, smiling, or doing "Mano po" are all wonderful ways to greet Lolo and Lola!'
        },
        {
          id: 'soc_3', lesson: 'Social • Taking Turns',
          prompt: 'Your cousin is playing with the toy car you want. What should you do?',
          englishHelper: 'How do we handle wanting a toy someone else is using?',
          visualHtml: '<div class="q-story-badge">🚗 Cousin\'s Toy Car</div>',
          options: ['⏳ Ask "My turn next?" and wait calmly', '🤏 Snatch it out of their hands', '😠 Push your cousin'],
          answer: '⏳ Ask "My turn next?" and wait calmly',
          hint: 'Asking nicely and waiting keeps playtime fun for everyone!',
          explanation: 'Asking for a turn nicely and waiting calmly avoids fights and keeps play fun!'
        },
        {
          id: 'soc_4', lesson: 'Social • Loud Gatherings',
          prompt: 'Everyone is singing karaoke loudly at a family party and it hurts your ears. What is okay to do?',
          englishHelper: 'What is a safe choice at a loud family party?',
          visualHtml: '<div class="q-story-badge">🎤🔊 Loud Party</div>',
          options: ['🎧 Tell Mom/Dad and rest in a quieter room', '💥 Pull out the speaker plug', '😭 Scream at everyone'],
          answer: '🎧 Tell Mom/Dad and rest in a quieter room',
          hint: 'Letting your parent know you need a quiet spot is always okay!',
          explanation: 'Telling Mom or Dad and stepping into a quieter room is smart and respectful!'
        },
        {
          id: 'soc_5', lesson: 'Social • Polite Answers',
          prompt: 'Mom calls your name: "Ready to eat?" What is the polite Filipino answer for Yes?',
          englishHelper: 'How do we say Yes politely to Mom?',
          visualHtml: '<div class="q-story-badge">👩🍽️ Mom Asking</div>',
          options: ['👍 "Opo, Mom!"', '🙅 "Hindi!" (shouting)', '🤐 Ignore her'],
          answer: '👍 "Opo, Mom!"',
          hint: 'Which short Filipino word means polite "Yes"?',
          explanation: '"Opo" is the polite Filipino way to say "Yes" to parents and elders!'
        },
        {
          id: 'soc_6', lesson: 'Social • Making Friends',
          prompt: 'A new child sits alone at lunch. How can you be a welcoming friend?',
          englishHelper: 'Pick a friendly way to welcome someone new.',
          visualHtml: '<div class="q-story-badge">🥪👋 New Classmate</div>',
          options: ['👋 Smile, wave, or say "Hi!"', '😝 Point and laugh', '🚫 Tell them to leave'],
          answer: '👋 Smile, wave, or say "Hi!"',
          hint: 'Even a quiet wave or smile makes someone feel welcome!',
          explanation: 'A friendly smile, wave, or "Hi!" helps new classmates feel included!'
        },
        {
          id: 'soc_7', lesson: 'Social • Borrowing',
          prompt: 'You want to borrow your classmate\'s blue crayon. What should you say?',
          englishHelper: 'How do you ask to borrow something?',
          visualHtml: '<div class="q-story-badge">🖍️ Blue Crayon</div>',
          options: ['🙋 "May I borrow? / Pahiram po?"', '🤏 Take it without asking', '🗣️ "Give me that!"'],
          answer: '🙋 "May I borrow? / Pahiram po?"',
          hint: '"Pahiram po" means "May I borrow please?"',
          explanation: 'Asking "May I borrow?" or "Pahiram po?" shows respect for other people\'s things!'
        },
        {
          id: 'soc_8', lesson: 'Social • Accidents',
          prompt: 'You accidentally bump a classmate\'s water bottle and it tips over. What should you do?',
          englishHelper: 'What do we do after an accidental bump?',
          visualHtml: '<div class="q-story-badge">💧 Accidental Spill</div>',
          options: ['🙏 Say "Sorry / Paumanhin po" and help pick it up', '🏃 Run away fast', '😂 Laugh'],
          answer: '🙏 Say "Sorry / Paumanhin po" and help pick it up',
          hint: 'Accidents happen! Saying sorry and helping fixes it.',
          explanation: 'Saying "Sorry" or "Paumanhin po" and helping pick it up shows kindness and honesty!'
        },
        {
          id: 'soc_9', lesson: 'Social • Grocery Line',
          prompt: 'You are standing in line at the grocery store. What is the right way to wait?',
          englishHelper: 'How do we behave while waiting in a store line?',
          visualHtml: '<div class="q-story-badge">🛒⏳ Grocery Checkout</div>',
          options: ['🧍 Stand calmly with Mom/Dad and wait your turn', '🛒 Push the cart into people', '🏃 Run down the aisles'],
          answer: '🧍 Stand calmly with Mom/Dad and wait your turn',
          hint: 'Staying beside Mom or Dad keeps you safe and polite!',
          explanation: 'Standing calmly with Mom or Dad while waiting your turn is safe and polite!'
        },
        {
          id: 'soc_10', lesson: 'Social • Listening',
          prompt: 'Your teacher is reading a picture book to the class. What should we do?',
          englishHelper: 'How do we show respect during story time?',
          visualHtml: '<div class="q-story-badge">👩‍🏫📖 Story Time</div>',
          options: ['👂 Look and listen quietly', '📢 Talk loudly over the teacher', '🤸 Jump on the desk'],
          answer: '👂 Look and listen quietly',
          hint: 'Quiet ears help everyone enjoy the story!',
          explanation: 'Looking and listening quietly lets everyone hear the story nicely!'
        },
        {
          id: 'soc_11', lesson: 'Social • Declining Politely',
          prompt: 'Auntie offers you spicy food you do not want to eat. How do you say no politely?',
          englishHelper: 'How do you refuse food politely in Tagalog?',
          visualHtml: '<div class="q-story-badge">🌶️🙅 Saying No Politely</div>',
          options: ['🙏 "Hindi po, salamat po."', '🤮 Say "Yuck, gross!"', '🍽️ Throw the plate'],
          answer: '🙏 "Hindi po, salamat po."',
          hint: 'Add "po" and "salamat po" so saying no stays kind!',
          explanation: '"Hindi po, salamat po." means "No thank you" — polite and clear!'
        },
        {
          id: 'soc_12', lesson: 'Social • Classroom Help',
          prompt: 'Your friend dropped their pencils all over the floor. What can you do?',
          englishHelper: 'How can you help a friend who dropped pencils?',
          visualHtml: '<div class="q-story-badge">✏️✏️ Dropped Pencils</div>',
          options: ['🤝 Help pick them up and give them back', '🦶 Step on them', '🙈 Walk away'],
          answer: '🤝 Help pick them up and give them back',
          hint: 'Helping hands make cleanup fast!',
          explanation: 'Helping pick up dropped pencils is a kind and helpful choice!'
        },
        {
          id: 'soc_13', lesson: 'Social • Guests at Home',
          prompt: 'Your family has a visitor (bisita) at home. What is good manners?',
          englishHelper: 'How should we treat a visitor at home?',
          visualHtml: '<div class="q-story-badge">🏡👋 Visitor (Bisita)</div>',
          options: ['😊 Greet them politely or offer water', '😠 Shout at your sibling', '🚪 Slam the door'],
          answer: '😊 Greet them politely or offer water',
          hint: 'Filipinos welcome guests warmly!',
          explanation: 'Greeting visitors with a smile or offering water is wonderful Filipino hospitality!'
        },
        {
          id: 'soc_14', lesson: 'Social • Winning & Losing',
          prompt: 'You played a board game and your friend won this round. What can you say?',
          englishHelper: 'What is good sportsmanship when a friend wins?',
          visualHtml: '<div class="q-story-badge">🎲🏆 Friend Won the Game</div>',
          options: ['👏 "Good game!" and play again later', '💥 Flip the board game', '😡 Say "You cheated!"'],
          answer: '👏 "Good game!" and play again later',
          hint: 'Being kind even when we lose makes friends want to play again!',
          explanation: 'Saying "Good game!" shows great sportsmanship, and there is always another round!'
        },
        {
          id: 'soc_15', lesson: 'Social • Inside Voice',
          prompt: 'You are inside a quiet library or clinic. Which voice volume should we use?',
          englishHelper: 'Which voice fits a quiet library or clinic?',
          visualHtml: '<div class="q-story-badge">📚🤫 Quiet Place</div>',
          options: ['🤫 Soft inside voice (Mahinang boses)', '📢 Outdoor shouting voice', '🥁 Loud banging'],
          answer: '🤫 Soft inside voice (Mahinang boses)',
          hint: 'Match your voice to the quiet room!',
          explanation: 'Using a soft inside voice helps everyone feel calm in libraries and clinics!'
        }
      ]
    },

    // =========================================================================
    // MODULE 3: DAILY LIVING & PH SAFETY (4 Study Cards + 15 Questions)
    // =========================================================================
    {
      id: 'safety',
      title: 'Daily Living & PH Safety',
      subtitle: 'Hygiene, street safety, earthquake drill & helpers',
      emoji: '🏠',
      color: '#2563eb',
      studyCards: [
        {
          lesson: 'Lesson 1 • Clean Body, Healthy Me',
          title: 'Everyday Hygiene Habits',
          emoji: '🧼',
          spokenSteps: [
            { text: 'Lesson 1. Everyday hygiene keeps our body clean and healthy!', voice: 'en-PH-RosaNeural' },
            { text: 'Wash your hands with soap before eating and after using the toilet. Brush your teeth morning and night!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-clean.jpg" alt="Clean habits" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🧼 Wash hands before eating &amp; after CR.<br>
                🪥 Brush teeth morning &amp; bedtime.<br>
                🚿 Take a bath &amp; wear clean clothes!
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 2 • Street & Mall Safety',
          title: 'Crossing Roads & Staying With Family',
          emoji: '🚦',
          spokenSteps: [
            { text: 'Lesson 2. Street and mall safety!', voice: 'en-PH-RosaNeural' },
            { text: 'Always hold an adult\'s hand and cross at the pedestrian lane, or', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'tawiran.', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'Look left, right, and left again. Never go with a stranger!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-steps.jpg" alt="Road safety" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🚶 Cross at the <b>tawiran</b> (pedestrian lane) holding Mom/Dad\'s hand.<br>
                👀 Look left, right, left before crossing.<br>
                🚫 Never leave with a stranger!
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 3 • PH Earthquake & Typhoon Safety',
          title: 'Duck, Cover, and Hold!',
          emoji: '🛡️',
          spokenSteps: [
            { text: 'Lesson 3. In the Philippines, we practice earthquake safety!', voice: 'en-PH-RosaNeural' },
            { text: 'When the ground shakes, remember: Duck down, Cover your head and neck under a sturdy table, and Hold on until shaking stops!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-clean.jpg" alt="Earthquake safety" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🛡️ <b>Earthquake Drill:</b> <b>Duck, Cover, and Hold</b> under a sturdy table!<br>
                ⛈️ <b>Typhoon:</b> Stay indoors, away from floodwater and broken wires.
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 4 • Safe Community Helpers',
          title: 'Who Helps Us in Emergencies?',
          emoji: '🚒',
          spokenSteps: [
            { text: 'Lesson 4. Safe community helpers!', voice: 'en-PH-RosaNeural' },
            { text: 'Doctors and nurses heal us. Firefighters or', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'bumbero', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'put out fires. Police and', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'barangay tanod', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'keep our neighborhood safe!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-kindness.jpg" alt="Community helpers" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                👩‍⚕️ <b>Doctor / Nurse</b> = Sick or hurt<br>
                🚒 <b>Bumbero</b> = Fires • 👮 <b>Police / Tanod</b> = Lost or safety help
              </div>
            </div>
          `
        }
      ],
      questions: [
        {
          id: 'safe_1', lesson: 'Safety • Hygiene',
          prompt: 'Before eating lunch, what should you always do first?',
          englishHelper: 'What hygiene step comes before eating?',
          visualHtml: '<div class="q-story-badge">🍽️🧼 Ready for Lunch</div>',
          options: ['🧼 Wash hands with soap and water', '👟 Put on muddy shoes', '🧸 Rub dirt on hands'],
          answer: '🧼 Wash hands with soap and water',
          hint: 'Washing away germs keeps our tummy safe!',
          explanation: 'Washing hands with soap and water before eating removes germs and keeps us healthy!'
        },
        {
          id: 'safe_2', lesson: 'Safety • Crossing the Road',
          prompt: 'Where is the safest place to cross a busy Philippine street?',
          englishHelper: 'Where should you cross the road with an adult?',
          visualHtml: '<div class="q-story-badge">🚦🚶 Crossing the Street</div>',
          options: ['🚶 Pedestrian lane (Tawiran) holding an adult\'s hand', '🏃 Run across the middle of traffic', '🙈 Close your eyes and walk'],
          answer: '🚶 Pedestrian lane (Tawiran) holding an adult\'s hand',
          hint: 'Look for the white striped crosswalk ("tawiran")!',
          explanation: 'Always cross at the pedestrian lane (tawiran) while holding a trusted adult\'s hand!'
        },
        {
          id: 'safe_3', lesson: 'Safety • Earthquake Drill',
          prompt: 'The ground starts shaking during an earthquake! What are the 3 safety steps?',
          englishHelper: 'What do we do during an earthquake?',
          visualHtml: '<div class="q-story-badge">🛡️ Earthquake Drill</div>',
          options: ['🛡️ Duck, Cover, and Hold under a sturdy table', '🪟 Stand right beside glass windows', '🏃 Use the elevator'],
          answer: '🛡️ Duck, Cover, and Hold under a sturdy table',
          hint: 'Protect your head and neck under a strong table!',
          explanation: 'Duck, Cover your head and neck, and Hold on under a sturdy table until the shaking stops!'
        },
        {
          id: 'safe_4', lesson: 'Safety • Lost in Mall',
          prompt: 'You look around at the mall and cannot see Mom or Dad! Who is the SAFEST person to ask for help?',
          englishHelper: 'Who should you ask for help if separated in a mall?',
          visualHtml: '<div class="q-story-badge">🏬👮 Separated at the Mall</div>',
          options: ['👮 A uniformed mall security guard or store cashier', '🚗 A stranger offering candy outside', '🏃 Run out to the parking lot alone'],
          answer: '👮 A uniformed mall security guard or store cashier',
          hint: 'Stay inside the mall and look for someone wearing a mall guard or store uniform!',
          explanation: 'Stay put inside and ask a uniformed mall security guard or cashier to call your parents!'
        },
        {
          id: 'safe_5', lesson: 'Safety • Helpers',
          prompt: 'A small fire starts in a house. Which helper puts out fires?',
          englishHelper: 'Who puts out fires?',
          visualHtml: '<div class="q-story-badge">🔥🚒 Fire Emergency</div>',
          options: ['🚒 Firefighter (Bumbero)', '👩‍🏫 Teacher (Guro)', '🍞 Baker'],
          answer: '🚒 Firefighter (Bumbero)',
          hint: '"Bumbero" rides the red fire truck!',
          explanation: 'Firefighters (Bumbero) put out fires and rescue people safely!'
        },
        {
          id: 'safe_6', lesson: 'Safety • Strangers',
          prompt: 'A stranger in a car says, "Come inside, I have toys for you!" What should you do?',
          englishHelper: 'What is the safe choice when a stranger invites you into a car?',
          visualHtml: '<div class="q-story-badge">🚗🚫 Stranger Danger</div>',
          options: ['🏃 Say "NO!", step back, and go straight to Mom/Dad or a teacher', '🚗 Get inside the car', '🤫 Keep it a secret'],
          answer: '🏃 Say "NO!", step back, and go straight to Mom/Dad or a teacher',
          hint: 'Never go anywhere with a stranger, even if they offer toys or candy!',
          explanation: 'Say "NO!", move away quickly, and tell a trusted adult right away!'
        },
        {
          id: 'safe_7', lesson: 'Safety • Home Electrical',
          prompt: 'Your hands are wet from washing. Should you touch an electric plug or outlet?',
          englishHelper: 'Is it safe to touch electric plugs with wet hands?',
          visualHtml: '<div class="q-story-badge">💧🔌 Wet Hands & Plugs</div>',
          options: ['🚫 No! Dry your hands first or ask an adult', '✅ Yes, anytime', '💦 Splash water on the outlet'],
          answer: '🚫 No! Dry your hands first or ask an adult',
          hint: 'Water and electricity do not mix safely!',
          explanation: 'Never touch electric outlets with wet hands — dry your hands first and let adults handle plugs!'
        },
        {
          id: 'safe_8', lesson: 'Safety • Jeepney & Tricycle',
          prompt: 'When riding a jeepney or tricycle, how do we stay safe?',
          englishHelper: 'How do we ride a jeepney or tricycle safely?',
          visualHtml: '<div class="q-story-badge">🚐 Safe Riding</div>',
          options: ['🪑 Sit properly inside and hold on until it fully stops', '🤸 Jump out while it is still moving', '🙋 Stick your head far outside'],
          answer: '🪑 Sit properly inside and hold on until it fully stops',
          hint: 'Wait until the wheels completely stop before stepping out!',
          explanation: 'Sitting inside, keeping hands in, and waiting for a full stop keeps you safe!'
        },
        {
          id: 'safe_9', lesson: 'Safety • Hygiene',
          prompt: 'How often should we brush our teeth to keep them strong and cavity-free?',
          englishHelper: 'When should we brush our teeth?',
          visualHtml: '<div class="q-story-badge">🪥✨ Brushing Teeth</div>',
          options: ['🪥 Every morning and before bedtime', '📅 Once a month', '🍬 Only after eating candy once a year'],
          answer: '🪥 Every morning and before bedtime',
          hint: 'Brush at least twice every single day!',
          explanation: 'Brushing every morning and before bed keeps teeth clean and healthy!'
        },
        {
          id: 'safe_10', lesson: 'Safety • Typhoon Safety',
          prompt: 'There is a strong typhoon and floodwater outside. Where is the safest place to be?',
          englishHelper: 'What is safe during a strong typhoon and flood?',
          visualHtml: '<div class="q-story-badge">⛈️🏠 Typhoon Safety</div>',
          options: ['🏠 Stay safely indoors with family away from floodwater', '🏊 Swim in the dirty street flood', '🌳 Stand under a tall tree'],
          answer: '🏠 Stay safely indoors with family away from floodwater',
          hint: 'Floodwater has germs and hidden dangers — stay dry indoors!',
          explanation: 'Staying dry indoors with family keeps everyone safe during typhoons!'
        },
        {
          id: 'safe_11', lesson: 'Safety • Medicine Safety',
          prompt: 'You see colorful pills on the table that look like candy. What should you do?',
          englishHelper: 'What should you do if you see pills or medicine?',
          visualHtml: '<div class="q-story-badge">💊🚫 Not Candy!</div>',
          options: ['🚫 Never eat them — ask Mom or Dad first', '🍬 Eat them like candy', '🥤 Mix them in juice'],
          answer: '🚫 Never eat them — ask Mom or Dad first',
          hint: 'Medicine is NOT candy! Only take medicine given by your parents or doctor.',
          explanation: 'Never touch or eat pills without Mom or Dad — medicine can look like candy!'
        },
        {
          id: 'safe_12', lesson: 'Safety • Kitchen Safety',
          prompt: 'A pot on the stove is steaming hot. What is the safe rule in the kitchen?',
          englishHelper: 'How do we stay safe near a hot stove?',
          visualHtml: '<div class="q-story-badge">🍳🔥 Hot Stove</div>',
          options: ['✋ Keep a safe distance and let adults cook', '🖐️ Touch the hot pan', '🏃 Run fast right past the stove'],
          answer: '✋ Keep a safe distance and let adults cook',
          hint: 'Hot pans and stoves can burn fingers — stay safely back!',
          explanation: 'Keeping a safe distance from hot stoves prevents burns!'
        },
        {
          id: 'safe_13', lesson: 'Safety • Emergency Info',
          prompt: 'Why is it helpful to know Mom or Dad\'s full name and phone number (or carry an ID card)?',
          englishHelper: 'Why should we know our parent\'s name or have an ID card?',
          visualHtml: '<div class="q-story-badge">🪪 Family Contact Info</div>',
          options: ['📞 So safe helpers can call your parents fast if needed', '🎮 To play video games', '🎨 For drawing only'],
          answer: '📞 So safe helpers can call your parents fast if needed',
          hint: 'If you ever get separated, a guard can call your parents right away!',
          explanation: 'Knowing your parent\'s name or wearing a contact ID helps helpers reunite you fast!'
        },
        {
          id: 'safe_14', lesson: 'Safety • Helpers',
          prompt: 'You have a high fever and cough. Who helps check your body and give medicine?',
          englishHelper: 'Who helps when we are sick?',
          visualHtml: '<div class="q-story-badge">🤒🩺 High Fever</div>',
          options: ['👩‍⚕️ Doctor and Nurse', '🚒 Firefighter', '👮 Traffic enforcer'],
          answer: '👩‍⚕️ Doctor and Nurse',
          hint: 'Who works at the clinic or hospital?',
          explanation: 'Doctors and nurses check our health and help us get better!'
        },
        {
          id: 'safe_15', lesson: 'Safety • Clean Home',
          prompt: 'You finished playing with blocks on the floor. What keeps everyone safe from tripping?',
          englishHelper: 'What should we do with toys after playing?',
          visualHtml: '<div class="q-story-badge">🧸📦 Toys on the Floor</div>',
          options: ['📦 Pack the blocks back into the toy bin', '🦶 Leave them scattered by the door', '🙈 Kick them under the sofa'],
          answer: '📦 Pack the blocks back into the toy bin',
          hint: 'Packing toys away keeps the floor neat and safe for walking!',
          explanation: 'Putting toys back in the bin keeps the floor clear so nobody trips!'
        }
      ]
    },

    // =========================================================================
    // MODULE 4: EVERYDAY COMMUNICATION (4 Study Cards + 15 Questions)
    // =========================================================================
    {
      id: 'comm',
      title: 'Everyday Communication',
      subtitle: 'Expressing needs, Tagalog-English phrases & following steps',
      emoji: '🗣️',
      color: '#7c3aed',
      studyCards: [
        {
          lesson: 'Lesson 1 • Sharing Your Needs',
          title: 'Important Phrases for Home & School',
          emoji: '💬',
          spokenSteps: [
            { text: 'Lesson 1. Sharing your needs clearly!', voice: 'en-PH-RosaNeural' },
            { text: 'Tubig po', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means Water please.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'CR po', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means Toilet please.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Tulong po', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means Help please!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-story.jpg" alt="Sharing needs" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                💧 <b>Tubig po</b> = Water please<br>
                🚽 <b>CR po</b> = Toilet / Comfort Room please<br>
                🤝 <b>Tulong po</b> = Help please • 🩹 <b>Masakit po</b> = It hurts
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 2 • Asking Kindly',
          title: 'Pahingi po, Pakiabot po & Paumanhin po',
          emoji: '🙏',
          spokenSteps: [
            { text: 'Lesson 2. Polite everyday Tagalog phrases!', voice: 'en-PH-RosaNeural' },
            { text: 'Pahingi po', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means May I have some please.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Pakiabot po', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means Please pass it.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Paumanhin po', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means I am sorry!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-kindness.jpg" alt="Polite phrases" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🍪 <b>Pahingi po</b> = May I have some please?<br>
                📖 <b>Pakiabot po</b> = Please pass it<br>
                🙏 <b>Paumanhin po</b> = I am sorry
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 3 • Listening to 1-Step Directions',
          title: 'Look, Listen & Do One Step!',
          emoji: '👂',
          spokenSteps: [
            { text: 'Lesson 3. Following one-step directions! When someone says "Sit on the blue chair", find the blue chair and sit down calmly.', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-steps.jpg" alt="Following steps" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                1️⃣ Listen carefully to the key action word.<br>
                2️⃣ Picture it in your mind, then do it!
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 4 • Following 2-Step Directions',
          title: 'First This, Then That!',
          emoji: '✌️',
          spokenSteps: [
            { text: 'Lesson 4. Following two-step directions! Always do FIRST step first, THEN second step! For example: First pick up the book, then put it on the desk.', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-clean.jpg" alt="Two-step directions" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                🥇 <b>FIRST:</b> Do step 1<br>
                🥈 <b>THEN:</b> Do step 2 right after!
              </div>
            </div>
          `
        }
      ],
      questions: [
        {
          id: 'comm_1', lesson: 'Communication • Needs',
          prompt: 'You feel thirsty and want a drink. Which card or phrase should you use?',
          englishHelper: 'What do you say when you are thirsty?',
          visualHtml: '<div class="q-story-badge">💧 Thirsty</div>',
          options: ['💧 "Tubig po" (Water please)', '🚽 "CR po" (Toilet please)', '🩹 "Masakit po" (It hurts)'],
          answer: '💧 "Tubig po" (Water please)',
          hint: '"Tubig" means water!',
          explanation: '"Tubig po" means "Water please!" — clear and polite.'
        },
        {
          id: 'comm_2', lesson: 'Communication • Needs',
          prompt: 'You need to use the bathroom at school or the mall. What do you say?',
          englishHelper: 'How do you ask to use the bathroom in the Philippines?',
          visualHtml: '<div class="q-story-badge">🚽 Need Bathroom</div>',
          options: ['🚽 "CR po" (Toilet please)', '🍚 "Gutom po" (Hungry)', '🧸 "Laro tayo" (Let us play)'],
          answer: '🚽 "CR po" (Toilet please)',
          hint: 'In the Philippines, the bathroom is called CR (Comfort Room)!',
          explanation: '"CR po" means "Toilet please!" — everyone in the Philippines understands it right away.'
        },
        {
          id: 'comm_3', lesson: 'Communication • Needs',
          prompt: 'Your shoe zipper is stuck and you cannot open it alone. What can you say?',
          englishHelper: 'What do you say when you need help?',
          visualHtml: '<div class="q-story-badge">👟 Stuck Zipper</div>',
          options: ['🤝 "Tulong po" (Help please)', '✅ "Tapos na po" (All done)', '👋 "Tara na" (Let us go)'],
          answer: '🤝 "Tulong po" (Help please)',
          hint: '"Tulong" means help!',
          explanation: '"Tulong po" means "Help please!" — asking for help is smart!'
        },
        {
          id: 'comm_4', lesson: 'Communication • Pain',
          prompt: 'Your tummy or tooth hurts. Which phrase helps Mom and Dad know right away?',
          englishHelper: 'How do you tell your parents something hurts?',
          visualHtml: '<div class="q-story-badge">🩹 Something Hurts</div>',
          options: ['🩹 "Masakit po" (It hurts)', '😊 "Masaya ako" (I am happy)', '💛 "Salamat po" (Thank you)'],
          answer: '🩹 "Masakit po" (It hurts)',
          hint: '"Masakit" means painful or hurts!',
          explanation: '"Masakit po" means "It hurts" — and you can point to where it hurts so parents can help!'
        },
        {
          id: 'comm_5', lesson: 'Communication • Tagalog Phrases',
          prompt: 'What does "Tapos na po" mean in English?',
          englishHelper: 'Translate "Tapos na po".',
          visualHtml: '<div class="q-story-badge">✅ Tapos na po</div>',
          options: ['All done / I am finished', 'Wait a moment', 'I want water'],
          answer: 'All done / I am finished',
          hint: 'You say this when you finish eating or finish an activity!',
          explanation: '"Tapos na po" means "All done!" or "I am finished!"'
        },
        {
          id: 'comm_6', lesson: 'Communication • Tagalog Phrases',
          prompt: 'What does "Pahingi po" mean when Mom is holding cookies?',
          englishHelper: 'Translate "Pahingi po".',
          visualHtml: '<div class="q-story-badge">🍪 Pahingi po</div>',
          options: ['May I have some please?', 'Put it in the trash', 'I am sleepy'],
          answer: 'May I have some please?',
          hint: 'Say this politely when asking for a snack or share!',
          explanation: '"Pahingi po" means "May I have some please?"'
        },
        {
          id: 'comm_7', lesson: 'Communication • Tagalog Phrases',
          prompt: 'What does "Sandali lang po" mean?',
          englishHelper: 'Translate "Sandali lang po".',
          visualHtml: '<div class="q-story-badge">⏳ Sandali lang po</div>',
          options: ['Just a moment / Wait please', 'Let us run', 'Good morning'],
          answer: 'Just a moment / Wait please',
          hint: 'Think of holding up one finger politely when you need a second!',
          explanation: '"Sandali lang po" means "Just a moment" or "Wait please!"'
        },
        {
          id: 'comm_8', lesson: 'Communication • Polite Requests',
          prompt: 'The spoon is across the table where you cannot reach. What can you say?',
          englishHelper: 'How do you ask someone to pass the spoon?',
          visualHtml: '<div class="q-story-badge">🥄 Spoon Across the Table</div>',
          options: ['🙏 "Pakiabot po ng kutsara" (Please pass the spoon)', '😫 Climb onto the table', '📢 Scream'],
          answer: '🙏 "Pakiabot po ng kutsara" (Please pass the spoon)',
          hint: '"Pakiabot po" means "Please pass"!',
          explanation: '"Pakiabot po" politely asks someone to pass something you cannot reach!'
        },
        {
          id: 'comm_9', lesson: 'Communication • 1-Step Direction',
          prompt: 'Teacher says: "Put the red apple inside the basket." Which picture matches?',
          englishHelper: 'Follow the 1-step direction: red apple inside the basket.',
          visualHtml: '<div class="q-story-badge">🍎➡️🧺 Follow the Direction</div>',
          options: ['🍎 inside 🧺', '🍌 inside 📦', '🍎 under 🪑'],
          answer: '🍎 inside 🧺',
          hint: 'Look for the RED APPLE and the BASKET!',
          explanation: 'Putting the red apple inside the basket matches the exact instruction!'
        },
        {
          id: 'comm_10', lesson: 'Communication • 2-Step Direction',
          prompt: 'Mom says: "First wash your hands, then sit at the table." What do you do FIRST?',
          englishHelper: 'Look closely at the word FIRST in the 2-step instruction.',
          visualHtml: '<div class="q-story-badge">1️⃣ FIRST ➡️ 2️⃣ THEN</div>',
          options: ['🧼 Wash your hands', '🪑 Sit at the table', '📺 Turn on the TV'],
          answer: '🧼 Wash your hands',
          hint: 'Read what comes right after the word "First"!',
          explanation: 'Step 1 (First) is washing your hands, and Step 2 (Then) is sitting at the table!'
        },
        {
          id: 'comm_11', lesson: 'Communication • 2-Step Direction',
          prompt: 'Dad says: "First pick up your backpack, then hang it on the hook." What do you do SECOND?',
          englishHelper: 'Look closely at what comes AFTER picking up the backpack.',
          visualHtml: '<div class="q-story-badge">🎒➡️🪝 2-Step Direction</div>',
          options: ['🪝 Hang it on the hook', '🎒 Drop it on the floor', '👟 Take off your shoes'],
          answer: '🪝 Hang it on the hook',
          hint: 'Read what comes after the word "then"!',
          explanation: 'First you pick up the backpack, and second (then) you hang it on the hook!'
        },
        {
          id: 'comm_12', lesson: 'Communication • Yes / No',
          prompt: 'When someone asks "Do you want to play?", and you do NOT want to right now, what can you say?',
          englishHelper: 'How do you say no politely?',
          visualHtml: '<div class="q-story-badge">🙅 Polite No</div>',
          options: ['🙅 "Hindi po, maybe later" (No thank you)', '😠 Hit them', '🏃 Push them down'],
          answer: '🙅 "Hindi po, maybe later" (No thank you)',
          hint: 'It is always okay to say "No thank you" politely!',
          explanation: 'Saying "Hindi po, maybe later" lets friends know kindly that you want space right now!'
        },
        {
          id: 'comm_13', lesson: 'Communication • Greetings',
          prompt: 'What does "Magandang umaga po" mean when you wake up?',
          englishHelper: 'Translate "Magandang umaga po".',
          visualHtml: '<div class="q-story-badge">☀️ Magandang umaga po</div>',
          options: ['Good morning', 'Good night', 'I am hungry'],
          answer: 'Good morning',
          hint: '"Umaga" means morning!',
          explanation: '"Magandang umaga po" means "Good morning"!'
        },
        {
          id: 'comm_14', lesson: 'Communication • Asking Questions',
          prompt: 'You want to know where your favorite blue toy is. Which question helps?',
          englishHelper: 'Pick the question that asks WHERE something is.',
          visualHtml: '<div class="q-story-badge">🧸❓ Missing Blue Toy</div>',
          options: ['❓ "Where is my blue toy, please?"', '📢 "Blue!" (yelling)', '😭 Cry without pointing'],
          answer: '❓ "Where is my blue toy, please?"',
          hint: 'Using "Where is..." helps adults find exactly what you are looking for!',
          explanation: 'Asking "Where is my blue toy, please?" gives clear words so Mom or Dad can help you find it!'
        },
        {
          id: 'comm_15', lesson: 'Communication • Self-Advocacy',
          prompt: 'You do not understand what the teacher asked you to do. What is a great thing to say?',
          englishHelper: 'What should you do when instructions are confusing?',
          visualHtml: '<div class="q-story-badge">🤔❓ Confused</div>',
          options: ['🙋 "Can you show me again, please?"', '🙈 Hide under the desk', '😡 Tear the worksheet'],
          answer: '🙋 "Can you show me again, please?"',
          hint: 'Asking for a visual example or repeat is always smart!',
          explanation: 'Asking "Can you show me again, please?" helps your teacher show you clearly step by step!'
        }
      ]
    },

    // =========================================================================
    // MODULE 5: FUNCTIONAL MATH & PHILIPPINE MONEY (4 Study Cards + 15 Questions)
    // =========================================================================
    {
      id: 'money',
      title: 'Functional Math & PH Money',
      subtitle: 'Real Philippine coins & bills, counting & sari-sari buying',
      emoji: '🇵🇭',
      color: '#059669',
      studyCards: [
        {
          lesson: 'Lesson 1 • Real Philippine Coins',
          title: 'Know Our 5 Philippine Coins!',
          emoji: '🪙',
          spokenSteps: [
            { text: 'Lesson 1. Real Philippine coins!', voice: 'en-PH-RosaNeural' },
            { text: 'Our five coins are 25 centavos, 1 peso, 5 pesos, 10 pesos, and the two-tone 20 peso coin!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-rule-box">
              <b>5 Philippine Coins:</b>
              <div class="money-row">
                <div class="money-item"><img src="assets/money/coin-25c.jpg" alt="25 centavos" class="real-coin-img"><span>25¢</span></div>
                <div class="money-item"><img src="assets/money/coin-1.jpg" alt="1 peso" class="real-coin-img"><span>₱1</span></div>
                <div class="money-item"><img src="assets/money/coin-5.jpg" alt="5 pesos" class="real-coin-img"><span>₱5</span></div>
                <div class="money-item"><img src="assets/money/coin-10.jpg" alt="10 pesos" class="real-coin-img"><span>₱10</span></div>
                <div class="money-item"><img src="assets/money/coin-20.png" alt="20 pesos" class="real-coin-img"><span>₱20</span></div>
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 2 • Real Philippine Bills',
          title: 'Know Our Philippine Paper Bills!',
          emoji: '💵',
          spokenSteps: [
            { text: 'Lesson 2. Real Philippine paper bills! Each bill has its own color and number: 20 pesos orange, 50 pesos red, 100 pesos purple, 200 pesos green, 500 pesos yellow, and 1,000 pesos blue!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-rule-box">
              <b>Philippine Bills (Least to Greatest):</b>
              <div class="money-row">
                <div class="money-item"><img src="assets/money/bill-20.jpg" alt="20 pesos" class="real-bill-img"><span>₱20</span></div>
                <div class="money-item"><img src="assets/money/bill-50.jpg" alt="50 pesos" class="real-bill-img"><span>₱50</span></div>
                <div class="money-item"><img src="assets/money/bill-100.jpg" alt="100 pesos" class="real-bill-img"><span>₱100</span></div>
                <div class="money-item"><img src="assets/money/bill-200.png" alt="200 pesos" class="real-bill-img"><span>₱200</span></div>
                <div class="money-item"><img src="assets/money/bill-500.jpg" alt="500 pesos" class="real-bill-img"><span>₱500</span></div>
                <div class="money-item"><img src="assets/money/bill-1000.jpg" alt="1000 pesos" class="real-bill-img"><span>₱1,000</span></div>
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 3 • Counting & Sari-Sari Store',
          title: 'Paying for Snacks at the Store',
          emoji: '🏪',
          spokenSteps: [
            { text: 'Lesson 3. Paying at the sari-sari store! Look at the price tag, match the right peso coin or bill, and say', voice: 'en-PH-RosaNeural', pauseAfter: 0.08 },
            { text: 'Salamat po!', voice: 'fil-PH-BlessicaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-eng-steps.jpg" alt="Store math" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                1️⃣ Check the price tag (e.g. <b>₱5</b> or <b>₱20</b>).<br>
                2️⃣ Match the coin or bill with the same number.<br>
                3️⃣ Hand it nicely and say <b>Salamat po!</b>
              </div>
            </div>
          `
        },
        {
          lesson: 'Lesson 4 • Time of Day',
          title: 'Morning, Afternoon & Night!',
          emoji: '🕒',
          spokenSteps: [
            { text: 'Lesson 4. Time of day!', voice: 'en-PH-RosaNeural' },
            { text: 'Umaga', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means morning, when we wake up.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Hapon', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means afternoon, after lunch.', voice: 'en-PH-RosaNeural', pauseAfter: 0.30 },
            { text: 'Gabi', voice: 'fil-PH-BlessicaNeural', pauseAfter: 0.08 },
            { text: 'means night, when the moon shines and we sleep!', voice: 'en-PH-RosaNeural' }
          ],
          contentHtml: `
            <div class="study-two-col">
              <img src="assets/study-gmrc-family.jpg" alt="Time of day" class="study-hero-img">
              <div class="study-rule-box" style="text-align:left; line-height:1.7;">
                ☀️ <b>Umaga</b> = Morning (breakfast)<br>
                🌤️ <b>Hapon</b> = Afternoon (play &amp; snacks)<br>
                🌙 <b>Gabi</b> = Night (dinner &amp; sleep)
              </div>
            </div>
          `
        }
      ],
      questions: [
        {
          id: 'mon_1', lesson: 'Money • Real Coins',
          prompt: 'Look at this real Philippine coin! How much is it worth?',
          englishHelper: 'Check the number printed on the coin.',
          visualHtml: '<div class="money-row"><img src="assets/money/coin-5.jpg" alt="5 peso coin" class="real-coin-img real-coin-lg"></div>',
          options: ['₱5 (5 pesos)', '₱1 (1 peso)', '₱10 (10 pesos)', '₱20 (20 pesos)'],
          answer: '₱5 (5 pesos)',
          hint: 'Look closely at the big number 5 on the coin!',
          explanation: 'The number 5 is printed right on the gold-colored coin — that is ₱5 (5 pesos)!'
        },
        {
          id: 'mon_2', lesson: 'Money • Real Coins',
          prompt: 'How much is this two-tone Philippine coin worth?',
          englishHelper: 'Read the number on the large silver-and-gold coin.',
          visualHtml: '<div class="money-row"><img src="assets/money/coin-10.jpg" alt="10 peso coin" class="real-coin-img real-coin-lg"></div>',
          options: ['₱10 (10 pesos)', '₱1 (1 peso)', '₱5 (5 pesos)', '25¢ (25 centavos)'],
          answer: '₱10 (10 pesos)',
          hint: 'Look at the two-digit number printed in the center!',
          explanation: 'That coin has 10 printed in the center — it is our ₱10 (10-peso) coin!'
        },
        {
          id: 'mon_3', lesson: 'Money • Real Bills',
          prompt: 'Look at this red Philippine bill! How much is it worth?',
          englishHelper: 'Check the color and the corner number on the bill.',
          visualHtml: '<div class="money-row"><img src="assets/money/bill-50.jpg" alt="50 peso bill" class="real-bill-img real-bill-lg"></div>',
          options: ['₱50 (50 pesos)', '₱20 (20 pesos)', '₱100 (100 pesos)', '₱500 (500 pesos)'],
          answer: '₱50 (50 pesos)',
          hint: 'Look at the number 50 in the corner of the red bill!',
          explanation: 'The red Philippine bill with 50 in the corner is ₱50 (50 pesos)!'
        },
        {
          id: 'mon_4', lesson: 'Money • Real Bills',
          prompt: 'How much is this purple Philippine bill worth?',
          englishHelper: 'Check the number on the purple bill.',
          visualHtml: '<div class="money-row"><img src="assets/money/bill-100.jpg" alt="100 peso bill" class="real-bill-img real-bill-lg"></div>',
          options: ['₱100 (100 pesos)', '₱50 (50 pesos)', '₱200 (200 pesos)', '₱1,000 (1,000 pesos)'],
          answer: '₱100 (100 pesos)',
          hint: 'Count the digits in 1-0-0 on the purple bill!',
          explanation: 'The purple Philippine bill with 100 in the corner is ₱100 (100 pesos)!'
        },
        {
          id: 'mon_5', lesson: 'Money • Real Bills',
          prompt: 'Look at this blue Philippine bill! How much is it worth?',
          englishHelper: 'Check the biggest Philippine bill.',
          visualHtml: '<div class="money-row"><img src="assets/money/bill-1000.jpg" alt="1000 peso bill" class="real-bill-img real-bill-lg"></div>',
          options: ['₱1,000 (1,000 pesos)', '₱100 (100 pesos)', '₱500 (500 pesos)', '₱20 (20 pesos)'],
          answer: '₱1,000 (1,000 pesos)',
          hint: 'Count the zeros: 1 with THREE zeros!',
          explanation: 'The blue bill with 1000 is ₱1,000 (1,000 pesos)!'
        },
        {
          id: 'mon_6', lesson: 'Money • Counting',
          prompt: 'Count all the mangoes carefully! How many mangoes are there?',
          englishHelper: 'Count each mango one by one.',
          visualHtml: '<div class="q-story-badge" style="font-size:26px;">🥭 🥭 🥭 🥭 🥭<br>🥭 🥭 🥭</div>',
          options: ['8', '6', '10', '7'],
          answer: '8',
          hint: '5 on the top row, plus 3 on the bottom row!',
          explanation: '5 + 3 = 8! There are 8 mangoes.'
        },
        {
          id: 'mon_7', lesson: 'Money • Counting',
          prompt: 'Count the stars! How many stars do you see?',
          englishHelper: 'Count every star carefully.',
          visualHtml: '<div class="q-story-badge" style="font-size:24px;">⭐ ⭐ ⭐ ⭐ ⭐ ⭐<br>⭐ ⭐ ⭐ ⭐ ⭐ ⭐</div>',
          options: ['12', '10', '14', '9'],
          answer: '12',
          hint: 'There are 6 stars on top and 6 stars on the bottom!',
          explanation: '6 + 6 = 12! There are 12 stars.'
        },
        {
          id: 'mon_8', lesson: 'Money • Sari-Sari Store',
          prompt: 'A pack of biscuits costs ₱10. Which real coin pays for it exactly?',
          englishHelper: 'Match the ₱10 price tag.',
          visualHtml: '<div class="q-story-badge">🍪 Biscuits = ₱10</div>',
          options: ['🪙 ₱10 coin', '🪙 ₱1 coin', '🪙 ₱5 coin'],
          answer: '🪙 ₱10 coin',
          hint: 'Find the coin that has the exact same number 10!',
          explanation: 'A ₱10 coin pays for ₱10 biscuits with zero change needed!'
        },
        {
          id: 'mon_9', lesson: 'Money • Sari-Sari Store',
          prompt: 'A bottle of cold water costs ₱20. Which bill or coin pays ₱20?',
          englishHelper: 'Match the ₱20 price tag.',
          visualHtml: '<div class="q-story-badge">💧 Cold Water = ₱20</div>',
          options: ['💵 ₱20 bill or coin', '🪙 ₱5 coin', '🪙 ₱1 coin'],
          answer: '💵 ₱20 bill or coin',
          hint: 'Find the money that says 20!',
          explanation: 'A ₱20 bill or ₱20 coin pays for ₱20 water!'
        },
        {
          id: 'mon_10', lesson: 'Money • Adding Coins',
          prompt: 'You have one ₱5 coin and one ₱1 coin. How many pesos do you have in all?',
          englishHelper: 'Add 5 pesos plus 1 peso.',
          visualHtml: '<div class="money-row"><img src="assets/money/coin-5.jpg" alt="5" class="real-coin-img"><span style="font-size:24px;font-weight:900;">+</span><img src="assets/money/coin-1.jpg" alt="1" class="real-coin-img"></div>',
          options: ['₱6', '₱4', '₱10', '₱15'],
          answer: '₱6',
          hint: 'Start at 5 and count up 1 more!',
          explanation: '5 + 1 = 6! You have ₱6 in all.'
        },
        {
          id: 'mon_11', lesson: 'Money • Adding Coins',
          prompt: 'You have two ₱5 coins. How many pesos do you have altogether?',
          englishHelper: 'Add 5 pesos plus 5 pesos.',
          visualHtml: '<div class="money-row"><img src="assets/money/coin-5.jpg" alt="5" class="real-coin-img"><span style="font-size:24px;font-weight:900;">+</span><img src="assets/money/coin-5.jpg" alt="5" class="real-coin-img"></div>',
          options: ['₱10', '₱5', '₱15', '₱20'],
          answer: '₱10',
          hint: 'Count by 5s: 5, 10!',
          explanation: '5 + 5 = 10! Two ₱5 coins equal ₱10!'
        },
        {
          id: 'mon_12', lesson: 'Money • Comparing Values',
          prompt: 'Which Philippine bill is WORTH MORE?',
          englishHelper: 'Pick the bigger money value.',
          visualHtml: '<div class="money-row"><img src="assets/money/bill-20.jpg" alt="20" class="real-bill-img"><span style="font-weight:900;">vs</span><img src="assets/money/bill-100.jpg" alt="100" class="real-bill-img"></div>',
          options: ['₱100 bill', '₱20 bill', 'They are the same'],
          answer: '₱100 bill',
          hint: 'Which number is bigger: 100 or 20?',
          explanation: '100 is bigger than 20, so the ₱100 bill is worth more!'
        },
        {
          id: 'mon_13', lesson: 'Money • Time of Day',
          prompt: 'The sun just came up and you are eating breakfast. What time of day is it?',
          englishHelper: 'Name the morning time in Tagalog & English.',
          visualHtml: '<div class="q-story-badge">☀️🍳 Breakfast Time</div>',
          options: ['☀️ Umaga (Morning)', '🌙 Gabi (Night)', '🌤️ Hapon (Afternoon)'],
          answer: '☀️ Umaga (Morning)',
          hint: 'Breakfast happens right after waking up in the...',
          explanation: 'Umaga means morning — the start of the day!'
        },
        {
          id: 'mon_14', lesson: 'Money • Time of Day',
          prompt: 'The moon and stars are out and it is time for pajamas and sleep. What time is it?',
          englishHelper: 'Name the night time in Tagalog & English.',
          visualHtml: '<div class="q-story-badge">🌙😴 Bedtime</div>',
          options: ['🌙 Gabi (Night)', '☀️ Umaga (Morning)', '🌤️ Hapon (Afternoon)'],
          answer: '🌙 Gabi (Night)',
          hint: 'When the moon shines, we say "Magandang gabi!"',
          explanation: 'Gabi means night — time to rest and sleep!'
        },
        {
          id: 'mon_15', lesson: 'Money • Smart Buying',
          prompt: 'Your snack costs ₱15 and you have a ₱20 bill. Do you have ENOUGH money to buy it?',
          englishHelper: 'Is ₱20 enough to pay for ₱15?',
          visualHtml: '<div class="q-story-badge">💵 ₱20 vs 🧃 ₱15</div>',
          options: ['✅ Yes! ₱20 is enough (with ₱5 change)', '❌ No, ₱20 is too small'],
          answer: '✅ Yes! ₱20 is enough (with ₱5 change)',
          hint: 'Compare 20 and 15! Is 20 bigger than 15?',
          explanation: 'Yes! Since 20 is bigger than 15, you have enough money and will even get ₱5 change!'
        }
      ]
    }
  ]
};

if (typeof module !== 'undefined') {
  module.exports = { AUSOME_DATA };
}
