// Ausome Learner PH — 90-Day Flexible Brain Journey ("Brain Gym")
// 3 Progressive 30-Day Phases: Calm Pause -> Switch Gears & Hearing "No" -> Real-World Plan B Master
// Zero external dependencies; works 100% offline.

const FLEX_BRAIN_DATA = (() => {
  const phases = [
    { id: 1, title: '🌱 Calm Pause & Body Reset', subtitle: 'Days 1–30: Gentle breaths, stop-and-go play, and everyday home Plan B wins.', range: [1, 30] },
    { id: 2, title: '🔄 Switch Gears & Hearing "No"', subtitle: 'Days 31–60: Rule-switch games, school surprises, and "Maybe tomorrow!" practice.', range: [31, 60] },
    { id: 3, title: '🌟 Real-World Plan B Master', subtitle: 'Days 61–90: Community outings, noisy places, sibling sharing, and calm self-advocacy.', range: [61, 90] }
  ];

  const milestones = [15, 30, 45, 60, 75, 90];

  const parentScripts = [
    {
      situation: '🍌 Cut Banana / Wrong Cup / Little Mix-Up',
      sayThis: '"I know you wanted the whole banana. This one is cut today — let us take 1 calm breath, eat this or pick Plan B, and ask for a whole one tomorrow!"',
      whyItWorks: 'Validates disappointment without fixing everything on eggshells, and gives a clear tomorrow anchor.'
    },
    {
      situation: '👕 Favorite Shirt Is in the Wash',
      sayThis: '"You really love your pink shirt! It is getting clean today so it is fresh tomorrow. Let us pick blue or yellow for today!"',
      whyItWorks: 'Replaces a flat "No" with a predictable timeline ("tomorrow") and two safe choices.'
    },
    {
      situation: '🖍️ Someone Else Took the Purple Marker',
      sayThis: '"Wait — someone is using purple right now. Can we ask for a turn later and use blue or green first?"',
      whyItWorks: 'Models flexible Plan B problem-solving for school and peer play.'
    },
    {
      situation: '⏰ Time to Stop Tablet / Playtime',
      sayThis: '"One more minute left on our timer! Let us pause gently and put it to sleep until after dinner."',
      whyItWorks: 'Pairs predictable countdowns with a calm transition instead of a sudden grab.'
    },
    {
      situation: '🛍️ Mall or Gathering Feels Too Loud',
      sayThis: '"My ears hear a lot of noise too! Let us put on quiet headphones or step aside for 3 bubble breaths."',
      whyItWorks: 'Supports sensory regulation early before overload turns into a meltdown.'
    },
    {
      situation: '⚡ Brownout / Rain Cancels Outside Play',
      sayThis: '"Oh no, the rain/lights surprised us! Plan A is waiting — let us pick indoor Plan B together!"',
      whyItWorks: 'Turns unexpected Filipino home surprises into a team Plan B mission.'
    }
  ];

  // 45 Unique Plan B Scenarios (15 per phase)
  const planBScenarios = [
    // Phase 1 (Home & Everyday Little Surprises)
    ['Whole Banana Was Cut', '🍌', 'Dad sliced the banana, and you wanted it whole!', 'Hiniwa ang saging. Huminga nang malalim at pumili ng Plan B.',
      ['Eat the slices now & ask for a whole one tomorrow', 'Throw the plate on the floor', 'Scream until it glues back'], 0,
      'Awesome flexible brain! Asking for tomorrow is a superpower!'],
    ['Pink Shirt in the Wash', '👕', 'Your favorite pink shirt is still wet in the laundry.', 'Nasa labahan ang paboritong damit. Ano ang Plan B?',
      ['Pick another comfy shirt today, pink tomorrow', 'Refuse to wear any clothes', 'Cry for 30 minutes'], 0,
      'Great Plan B! Tomorrow your pink shirt will be clean and ready!'],
    ['Wrong Color Cup', '🥤', 'Your water was poured into the green cup instead of the blue cup.', 'Ibang kulay ng baso ang nagamit. Ano ang magandang gawin?',
      ['Drink from green today, blue next time', 'Spill the water out', 'Hit the table'], 0,
      'Cool and flexible! Water tastes just as refreshing in the green cup!'],
    ['Favorite Cereal Finished', '🥣', 'The cereal box is empty this morning!', 'Ubos na ang paboritong pagkain. Pili tayo ng Plan B!',
      ['Pick toast, egg, or fruit & add cereal to the list', 'Stomp feet in the kitchen', 'Skip breakfast angry'], 0,
      'Smart thinking! Adding it to the grocery list helps everyone!'],
    ['Tablet Battery Low', '🔋', 'The tablet needs to charge right in the middle of your video.', 'Low-bat na ang tablet at kailangang i-charge.',
      ['Plug it in calmly & play with blocks while waiting', 'Pull the charger out', 'Throw the tablet'], 0,
      'Great patience! Charging helps the tablet rest too!'],
    ['Ice Cream Flavor Out', '🍦', 'The store ran out of chocolate ice cream today.', 'Walang chocolate flavor ngayon. Ano ang Plan B?',
      ['Try vanilla or mango today, chocolate next visit', 'Lie down on the floor', 'Yell at the cashier'], 0,
      'Yum! Trying a new flavor is a brave Plan B!'],
    ['Shoes Are Muddy', '👟', 'Your favorite sneakers got muddy from the rain.', 'Maputik ang sapatos. Pili ng ibang sapatos muna!',
      ['Wear sandals or clean shoes while sneakers dry', 'Go barefoot outside', 'Kick the shoe rack'], 0,
      'Nice switch! Clean, dry feet feel much better!'],
    ['Puzzle Piece Missing', '🧩', 'One puzzle piece rolled under the sofa and you cannot find it yet.', 'Nawawala ang isang piraso ng puzzle.',
      ['Finish the rest & ask Mom/Dad to check under the sofa', 'Rip the puzzle box', 'Throw all the pieces'], 0,
      'Awesome teamwork! Asking for help keeps play fun!'],
    ['Cartoon Episode Ended', '📺', 'Your favorite show ended and it is time for dinner.', 'Tapos na ang palabas at kakain na.',
      ['Say "Bye show, see you tomorrow!" and wash hands', 'Hide the remote', 'Scream at the TV'], 0,
      'Smooth transition! Saying goodbye helps our brain switch gears!'],
    ['Toast Got Too Crunchy', '🍞', 'The toast came out darker than usual.', 'Medyo tostado ang tinapay ngayon.',
      ['Try a softer slice or ask gently for another', 'Throw the toast', 'Cry loudly'], 0,
      'Polite and calm! Asking gently works wonders!'],
    ['Bath Water Needs Warming', '🛁', 'The bath water is still filling up slowly.', 'Pinupuno pa ang tubig para sa paligo.',
      ['Count to 10 or pick bath toys while waiting', 'Splash water everywhere', 'Run away'], 0,
      'Calm waiting! Counting helps our body stay relaxed!'],
    ['Spoon Fell on Floor', '🥄', 'Your spoon dropped right when you were ready to eat.', 'Nahulog ang kutsara sa sahig.',
      ['Take 1 breath & get a clean spoon', 'Eat off the floor', 'Push the bowl away'], 0,
      'Easy fix! Getting a clean spoon takes just a second!'],
    ['Wind Blew Paper Away', '📄', 'A breeze blew your drawing off the table.', 'Nilipad ng hangin ang papel.',
      ['Walk calmly, pick it up, and put a book on top', 'Stomp on the paper', 'Give up drawing'], 0,
      'Clever Plan B! A paperweight keeps your art safe!'],
    ['Socks Feel Scratchy', '🧦', 'One pair of socks feels itchy on your toes.', 'Makati sa paa ang medyas.',
      ['Tell Mom/Dad calmly & swap for soft socks', 'Pull at your toes crying', 'Refuse to go'], 0,
      'Great self-advocacy! Speaking up helps your body feel comfy!'],
    ['Nightlight Bulb Out', '💡', 'Your bedroom nightlight stopped glowing at bedtime.', 'Napundi ang nightlight sa kuwarto.',
      ['Use a small lamp or hallway light tonight', 'Stay awake shouting', 'Hide under the bed'], 0,
      'Safe and calm! Another soft light keeps the room cozy!'],

    // Phase 2 (School, Peers & Hearing "No" Calmly)
    ['Purple Marker Is Taken', '🖍️', 'Someone else at school is using the purple marker you wanted.', 'May ibang gumagamit ng purple marker. Ano ang Plan B?',
      ['Ask to use it after them & pick blue first', 'Grab it from their hand', 'Refuse to color'], 0,
      'Super star! Sharing and picking another color shows real brain agility!'],
    ['Drawing Stays at School', '🎨', 'Teacher says your painting needs to dry and go home tomorrow.', 'Kailangang patuyuin muna ang drawing hanggang bukas.',
      ['Say "Okay, I can bring it home tomorrow!"', 'Fold the wet painting', 'Cry at the door'], 0,
      'Awesome! Tomorrow your painting will be dry and look amazing!'],
    ['Line Leader Turn Next Time', '🚶', 'Another classmate gets to be line leader today.', 'Iba muna ang line leader ngayon.',
      ['Smile and say "My turn will come another day!"', 'Push to the front', 'Sit down and refuse to walk'], 0,
      'Kind and flexible! Everyone gets a turn when we wait calmly!'],
    ['Rain Cancels Playground', '🌧️', 'Heavy rain means outdoor recess moved inside the classroom.', 'Umuulan kaya sa loob muna maglalaro.',
      ['Play indoor board games or draw with friends', 'Stand by the door crying', 'Throw a chair'], 0,
      'Great gear switch! Indoor games can be super fun too!'],
    ['Seat Changed in Class', '🪑', 'Teacher moved the desks around for a group activity.', 'Nagpalit ng puwesto ang mga upuan.',
      ['Find your name tag calmly & try the new spot', 'Drag the desk back', 'Cover ears and shout'], 0,
      'Brave! Trying a new spot helps our brain grow stronger!'],
    ['Tag Game Rules Changed', '🏃', 'Your friends added a "freeze" rule to the tag game.', 'May bagong rule sa laro ng mga kaibigan.',
      ['Ask "How do we play?" & try the new rule', 'Yell "Cheater!" and quit', 'Push everyone'], 0,
      'Team player! Learning new rules keeps playtime going!'],
    ['Snack Time Is 5 Mins Later', '🍎', 'Class finished an activity late so snack time starts in 5 minutes.', 'Medyo nahuli nang 5 minuto ang merienda.',
      ['Sip water & do 3 finger breaths while waiting', 'Bang on the lunchbox', 'Grab food early'], 0,
      'Great waiting skills! Drinking water helps while we wait!'],
    ['Swing Is Occupied', '🛝', 'Both swings at the park are being used right now.', 'May gumagamit pa ng swing.',
      ['Slide first or count to 20 until a swing opens', 'Pull the child off', 'Leave crying'], 0,
      'Smart Plan B! Sliding first makes waiting feel super short!'],
    ['Pencil Tip Broke', '✏️', 'Your pencil tip snapped right in the middle of writing.', 'Naputol ang tasa ng lapis.',
      ['Sharpen it calmly or borrow a spare pencil', 'Rip the worksheet', 'Throw the pencil'], 0,
      'No big deal! A quick sharpen gets you right back on track!'],
    ['Parent Says "Not Today"', '🛍️', 'Mom says "Hindi muna ngayon" to buying a toy at the store.', 'Sinabi ni Nanay na "Hindi muna ngayon."',
      ['Take 1 breath & add it to your birthday wish list', 'Drop on the floor', 'Grab it anyway'], 0,
      'Mature and calm! Wish lists help us remember what we like!'],
    ['Storybook Borrowed Already', '📚', 'The dinosaur book you wanted at the library is checked out.', 'Nahiram na ang paboritong libro.',
      ['Pick a space or animal book today, dino next week', 'Cry in the library', 'Hide under the table'], 0,
      'Explorer mindset! Discovering new books is exciting!'],
    ['Blocks Tower Knocked Over', '🧱', 'A friend accidentally bumped your tall block tower.', 'Natumba nang hindi sinasadya ang tower.',
      ['Take a breath & rebuild it even cooler together', 'Hit your friend', 'Kick all the blocks'], 0,
      'Awesome resilience! Rebuilding together makes it twice as fun!'],
    ['Music Class Too Loud', '🎵', 'The drums in music class sound extra loud today.', 'Masyadong malakas ang tambol sa klase.',
      ['Use quiet headphones or ask to sit near the back', 'Scream louder than the drums', 'Run out of room'], 0,
      'Smart sensory choice! Protecting your ears helps you stay calm!'],
    ['Wrong Sticker Color', '⭐', 'Teacher gave you a green star sticker instead of a gold one.', 'Green star ang nakuha imbes na gold.',
      ['Say "Thank you!" — green stars shine bright too!', 'Peel it off angrily', 'Ask for 5 more'], 0,
      'Grateful and flexible! Every star celebrates your effort!'],
    ['Computer Turn Ended', '💻', 'The classroom timer dinged — it is your classmate’s turn.', 'Tapos na ang oras sa computer.',
      ['Click pause, stand up calmly, and say "Your turn!"', 'Hold onto the mouse', 'Turn off the monitor'], 0,
      'Respectful and smooth! Great gear-switching!'],

    // Phase 3 (Community Outings, Brownouts, Siblings & Self-Advocacy)
    ['Haircut Buzz Sound', '✂️', 'The barber’s clippers sound loud near your ears.', 'Maingay ang panggupit ng buhok.',
      ['Ask for scissors/headphones & count to 10 calmly', 'Jump out of the chair', 'Swat the barber'], 0,
      'Brave! Telling adults what helps your ears makes haircuts easier!'],
    ['Dentist Light Is Bright', '🦷', 'The dentist lamp feels very bright on your eyes.', 'Maliwanag ang ilaw sa dentista.',
      ['Ask calmly for sunglasses & squeeze a stress ball', 'Clamp mouth shut yelling', 'Kick the chair'], 0,
      'Genius Plan B! Cool sunglasses make the dentist chair easy!'],
    ['Brownout at Home', '⚡', 'The electricity went out and the fan & Wi-Fi turned off.', 'Nag-brownout at namatay ang ilaw at Wi-Fi.',
      ['Grab a flashlight, fan yourself, & play shadow puppets', 'Scream in the dark', 'Throw pillows'], 0,
      'Awesome Filipino Plan B! Shadow puppets turn brownouts into fun!'],
    ['Heavy Manila Traffic', '🚗', 'The car is stuck in traffic longer than expected.', 'Matagal ang traffic sa daan.',
      ['Listen to calm music, play I-Spy, or breathe', 'Kick the front seat', 'Unbuckle seatbelt'], 0,
      'Safe and calm traveler! I-Spy makes traffic fly by!'],
    ['Long Grocery Checkout Line', '🛒', 'There are 5 carts ahead of you at the supermarket.', 'Mahaba ang pila sa cashier.',
      ['Hold Mom’s cart, help spot colors, or breathe', 'Run down the aisles', 'Sit crying'], 0,
      'Awesome helper! Spotting colors keeps your brain busy and calm!'],
    ['Jollibee Chicken Wait', '🍗', 'Your favorite meal takes 10 minutes extra to cook fresh.', 'Maghihintay pa nang 10 minuto para sa pagkain.',
      ['Sip water, color on paper, or play Quiet Hands', 'Bang on the table', 'Cry loudly'], 0,
      'Great patience! Fresh food is worth a calm wait!'],
    ['Sibling Wants Same Toy', '🧸', 'Your younger sibling wants to hold the car you are playing with.', 'Gustong humiram ng kapatid mo.',
      ['Offer a second car or set a 2-min turn timer', 'Hide all the toys', 'Push your sibling'], 0,
      'Kind big sibling! Offering a second toy solves it fast!'],
    ['Mall Escalator Out of Order', '🛍️', 'The escalator is blocked for repair, so we take the stairs.', 'Hindi gumagana ang escalator; maghahagdan muna.',
      ['Hold the handrail and take the stairs or elevator', 'Sit at the barrier', 'Refuse to move'], 0,
      'Flexible mover! Stairs and elevators get us there safely too!'],
    ['Birthday Party Noise', '🎈', 'Everyone sang loudly and popped balloons at the party.', 'Maingay ang mga lobo at kanta sa party.',
      ['Step to a quiet corner for 3 breaths & headphones', 'Throw party hats', 'Push guests away'], 0,
      'Smart self-care! Taking a quiet corner break lets you enjoy the party!'],
    ['Park Slide Is Wet', '🛝', 'Morning dew made the park slide wet.', 'Basa pa ang slide sa park.',
      ['Wipe it or play on the seesaw & swings first', 'Slide anyway getting soaked', 'Cry at the gate'], 0,
      'Clever Plan B! Swings and seesaws are super fun!'],
    ['Wrong Order Delivered', '🥡', 'The restaurant packed rice instead of fries.', 'Ibang side dish ang dumating.',
      ['Say calmly "Oops, let us ask Mom/Dad to check!"', 'Throw the bag', 'Refuse to eat anything'], 0,
      'Calm problem-solver! Checking kindly fixes mix-ups fast!'],
    ['Grandma Nap Time', '👵', 'Lola is resting so the living room needs quiet voices.', 'Nagpapahinga si Lola kaya tahimik muna.',
      ['Use whisper voice or play in your room calmly', 'Run shouting loudly', 'Bang pots together'], 0,
      'Respectful and loving! Whisper voices show care for Lola!'],
    ['Sudden Rain on Walk', '☔', 'It started drizzling while walking home.', 'Biglang umambon habang naglalakad.',
      ['Open umbrella or wait safely under a roof', 'Run into the road', 'Throw your bag'], 0,
      'Safe choice! Waiting under a dry roof keeps everyone safe!'],
    ['Doctor Check-Up Wait', '🩺', 'The clinic waiting room has more people than usual.', 'Maraming tao sa clinic ngayon.',
      ['Open Calm Corner Bubble Pop or read quietly', 'Pull Mom’s arm yelling', 'Run out the door'], 0,
      'Pro move! Using Bubble Pop in waiting rooms keeps your brain relaxed!'],
    ['Bedtime Routine Switched', '🌙', 'We brushed teeth before pajamas tonight instead of after.', 'Nauna ang pagsisipilyo bago magpalit ng pantulog.',
      ['Smile — both steps still get done calmly!', 'Refuse to wear pajamas', 'Throw toothbrush'], 0,
      'Plan B Master! Different order, same peaceful bedtime!']
  ];

  // 27 Traffic Light Stop & Switch Games (9 per phase)
  const trafficThemes = [
    // Phase 1 (Go & Freeze focus)
    ['Green Frog Hop!', '🐸', 'Tap on 🟢 GO! Freeze hands on 🔴 RED!'],
    ['Space Rocket Launch!', '🚀', 'Tap to boost on 🟢 GO! Hold still on 🔴 RED!'],
    ['Jeepney Stop & Go!', '🚌', 'Drive on 🟢 GO! Brake gently on 🔴 RED!'],
    ['Bouncing Ball Freeze!', '⚽', 'Tap to bounce on 🟢 GO! Freeze on 🔴 RED!'],
    ['Butterfly Flutter!', '🦋', 'Flutter on 🟢 GO! Rest on 🔴 RED!'],
    ['Train Station Stop!', '🚂', 'Chugga-chugga on 🟢 GO! Wait at 🔴 RED!'],
    ['Bunny Hop Pause!', '🐰', 'Hop on 🟢 GO! Freeze ears on 🔴 RED!'],
    ['Turtle Walk & Hide!', '🐢', 'Walk on 🟢 GO! Tuck in shell on 🔴 RED!'],
    ['Bubble Float Game!', '🫧', 'Float on 🟢 GO! Pause on 🔴 RED!'],
    // Phase 2 (Introduces Yellow Switch!)
    ['Star Switcheroo!', '⭐', 'Tap on 🟢 GO, Freeze on 🔴 RED, Tap Star on 🟡 SWITCH!'],
    ['Dino Gear Shift!', '🦕', 'Stomp on 🟢 GO, Freeze on 🔴 RED, Roar-tap on 🟡 SWITCH!'],
    ['Rainbow Color Flip!', '🌈', 'Tap on 🟢 GO, Hands off on 🔴 RED, Flip on 🟡 SWITCH!'],
    ['Kitten Pounce & Freeze!', '🐱', 'Pounce on 🟢 GO, Freeze on 🔴 RED, Stretch on 🟡 SWITCH!'],
    ['Robot Power Switch!', '🤖', 'Beep on 🟢 GO, Pause on 🔴 RED, Reboot on 🟡 SWITCH!'],
    ['Fish Swim & Turn!', '🐟', 'Swim on 🟢 GO, Float on 🔴 RED, Turn on 🟡 SWITCH!'],
    ['Bicycle Bell Ring!', '🚲', 'Pedal on 🟢 GO, Brake on 🔴 RED, Ring on 🟡 SWITCH!'],
    ['Kite Wind Shift!', '🪁', 'Fly on 🟢 GO, Hold on 🔴 RED, Glide on 🟡 SWITCH!'],
    ['Drumbeat Stop & Switch!', '🥁', 'Tap beat on 🟢 GO, Quiet on 🔴 RED, Clap on 🟡 SWITCH!'],
    // Phase 3 (Rapid Real-World Gear Shifting)
    ['Supermarket Cart Shift!', '🛒', 'Roll on 🟢 GO, Wait in line on 🔴 RED, Aisle B on 🟡 SWITCH!'],
    ['Weather Switcheroo!', '🌤️', 'Walk on 🟢 GO, Shelter on 🔴 RED, Umbrella on 🟡 SWITCH!'],
    ['School Bell Transition!', '🔔', 'Work on 🟢 GO, Listen on 🔴 RED, Next Subject on 🟡 SWITCH!'],
    ['Playground Turn Switch!', '🛝', 'Play on 🟢 GO, Wait turn on 🔴 RED, Slide B on 🟡 SWITCH!'],
    ['Chef Kitchen Swap!', '🍳', 'Stir on 🟢 GO, Cool down on 🔴 RED, New Bowl on 🟡 SWITCH!'],
    ['Firefly Glow & Rest!', '✨', 'Glow on 🟢 GO, Dim on 🔴 RED, Twinkle on 🟡 SWITCH!'],
    ['Music Freeze Champion!', '🎶', 'Dance on 🟢 GO, Statue on 🔴 RED, New Move on 🟡 SWITCH!'],
    ['City Crosswalk Pro!', '🚦', 'Cross on 🟢 GO, Wait curb on 🔴 RED, Look both ways on 🟡 SWITCH!'],
    ['Plan B Brain Master!', '🧠', 'Plan A on 🟢 GO, Breathe on 🔴 RED, Plan B on 🟡 SWITCH!']
  ];

  // 18 Breath-to-Reveal Resets (6 per phase)
  const breathThemes = [
    // Phase 1
    ['Cloudy Sky Rainbow', '🌈', 'Rainbow After the Rain!', 'My body is calm and bright.', 'Kalmado at masaya ang katawan ko.'],
    ['Sleepy Dino Wakeup', '🦕', 'Happy Baby Dino!', 'Slow breaths help me feel safe.', 'Ligtas ako kapag humihinga nang dahan-dahan.'],
    ['Ocean Wave Pearl', '🐚', 'Shiny Sea Pearl!', 'I can ride big feelings like a wave.', 'Kaya kong palipasin ang malakas na damdamin.'],
    ['Garden Butterfly', '🦋', 'Gentle Butterfly!', 'Quiet breaths give me wings.', 'Nagbibigay-lakas ang tahimik na paghinga.'],
    ['Cozy Moon & Stars', '🌙', 'Smiling Crescent Moon!', 'I can rest anytime I need.', 'Pwede akong magpahinga anumang oras.'],
    ['Sunny Sunflower', '🌻', 'Blooming Sunflower!', 'Patience helps me grow.', 'Lumalakas ako sa bawat paghihintay.'],
    // Phase 2
    ['Gentle Panda Snack', '🐼', 'Smiling Bamboo Panda!', 'Hearing "no" is okay — I am safe.', 'Ayos lang ang "hindi muna" — ligtas ako.'],
    ['Magic Kite Breeze', '🪁', 'Soaring Pinoy Kite!', 'I can switch gears like the wind.', 'Kaya kong magpalit ng plano nang kalmado.'],
    ['Friendly Firefly Jar', '✨', 'Glowing Fireflies!', 'One calm breath lights my way.', 'Isang malalim na hinga ang gabay ko.'],
    ['Mountain Eagle Glide', '🦅', 'Peaceful Eagle!', 'I see Plan A and Plan B clearly.', 'Malinaw sa akin ang Plan A at Plan B.'],
    ['Warm Cocoa Mug', '☕', 'Cozy Warm Mug!', 'I handle surprises calmly.', 'Kalmado ako kahit may biglang pagbabago.'],
    ['Puppy Belly Breaths', '🐶', 'Happy Puppy!', 'My breath is always with me.', 'Laging kasama ko ang aking paghinga.'],
    // Phase 3
    ['Mango Tree Shade', '🥭', 'Sweet Golden Mango!', 'Waiting calmly brings sweet rewards.', 'May magandang bunga ang paghihintay.'],
    ['Jeepney Sunrise', '🌅', 'Golden Morning Sky!', 'New day, fresh Plan B choices!', 'Bagong araw, bagong mga pagpipilian!'],
    ['Coral Reef Dolphin', '🐬', 'Playful Dolphin!', 'My flexible brain flows smoothly.', 'Magaan ang pag-iisip ko kapag nag-iiba ang plano.'],
    ['Lighthouse Beam', '🗼', 'Steady Lighthouse!', 'I stay steady even in loud places.', 'Matatag ako kahit sa maingay na lugar.'],
    ['Paper Boat River', '⛵', 'Floating Paper Boat!', 'I let small worries float away.', 'Pinapadaan ko lang ang maliliit na inis.'],
    ['90-Day Brain Champion', '🏆', 'Golden Flexible Brain!', 'I am calm, brave, and flexible!', 'Kalmado, matapang, at flexible ako!']
  ];

  // Build 90 ordered days (30 per phase: 15 Plan B, 9 Traffic, 6 Breath in a varied 10-day cycle x 9)
  // Cycle pattern per 10 days: [planb, traffic, planb, breath, traffic, planb, planb, traffic, planb, breath] -> 5 planb, 3 traffic, 2 breath per 10 days!
  const cyclePattern = ['planb', 'traffic', 'planb', 'breath', 'traffic', 'planb', 'planb', 'traffic', 'planb', 'breath'];
  let pIdx = 0;
  let tIdx = 0;
  let bIdx = 0;
  const days = [];

  const pickPlanBImage = (title) => {
    const t = String(title || '').toLowerCase();
    if (/banana|cup|cereal|ice cream|toast|spoon|order|jollibee|snack/.test(t)) return 'assets/brain/brain_banana.jpg';
    if (/shirt|shoes|socks/.test(t)) return 'assets/brain/brain_laundry.jpg';
    if (/bedtime|nightlight|bath|nap|brownout/.test(t)) return 'assets/brain/brain_bedtime.jpg';
    if (/haircut|dentist|doctor|music|party/.test(t)) return 'assets/brain/brain_haircut.jpg';
    if (/marker|drawing|paper|pencil|sticker/.test(t)) return 'assets/brain/brain_marker.jpg';
    if (/rain|playground|seat|tag|line|swing|blocks|computer|tablet|puzzle/.test(t)) return 'assets/brain/brain_school.jpg';
    if (/sibling|sharing/.test(t)) return 'assets/study-gmrc-kindness.jpg';
    if (/traffic|mall|grocery|parent|walk|cartoon/.test(t)) return 'assets/study-gmrc-family.jpg';
    if (/book|library/.test(t)) return 'assets/study-eng-story.jpg';
    return 'assets/study-eng-steps.jpg';
  };

  for (let dayNum = 1; dayNum <= 90; dayNum++) {
    const phase = dayNum <= 30 ? 1 : (dayNum <= 60 ? 2 : 3);
    const kind = cyclePattern[(dayNum - 1) % 10];

    if (kind === 'planb') {
      const [title, emoji, prompt, tagalogHelper, options, bestIndex, praise] = planBScenarios[pIdx++];
      days.push({
        day: dayNum,
        phase,
        type: 'planb',
        emoji,
        image: pickPlanBImage(title),
        title,
        prompt,
        tagalogHelper,
        options,
        bestIndex,
        praise,
        gentleCoach: 'That one might feel stressful. Let us pick the calm Plan B choice!'
      });
    } else if (kind === 'traffic') {
      const [title, emoji, prompt] = trafficThemes[tIdx++];
      const rounds = phase === 1
        ? [
            { signal: 'go', label: '🟢 GREEN LIGHT — TAP!', emoji },
            { signal: 'freeze', label: '🔴 RED LIGHT — HANDS OFF!', emoji: '✋' },
            { signal: 'go', label: '🟢 GREEN LIGHT — TAP!', emoji },
            { signal: 'freeze', label: '🔴 RED LIGHT — FREEZE!', emoji: '🧊' },
            { signal: 'go', label: '🟢 GREEN LIGHT — FINISH!', emoji }
          ]
        : [
            { signal: 'go', label: '🟢 GREEN LIGHT — TAP!', emoji },
            { signal: 'freeze', label: '🔴 RED LIGHT — HANDS OFF!', emoji: '✋' },
            { signal: 'switch', label: '🟡 SWITCH! TAP THE STAR ⭐', emoji: '⭐' },
            { signal: 'freeze', label: '🔴 RED LIGHT — FREEZE!', emoji: '🧊' },
            { signal: 'switch', label: '🟡 SWITCH! TAP PLAN B 🔄', emoji: '🔄' }
          ];
      days.push({
        day: dayNum,
        phase,
        type: 'traffic',
        emoji,
        image: 'assets/brain/brain_traffic_game.jpg',
        title,
        prompt,
        tagalogHelper: 'Tap on 🟢, keep hands still on 🔴, and switch gently on 🟡!',
        rounds
      });
    } else {
      const [title, emoji, revealTitle, affirmationEn, affirmationTl] = breathThemes[bIdx++];
      days.push({
        day: dayNum,
        phase,
        type: 'breath',
        emoji: '☁️',
        image: 'assets/brain/brain_breath_sky.jpg',
        title,
        prompt: 'Take 3 slow bubble breaths to clear the clouds and reveal your surprise!',
        tagalogHelper: 'Huminga nang tatlong beses para makita ang sorpresa!',
        breathsNeeded: 3,
        revealEmoji: emoji,
        revealTitle,
        affirmationEn,
        affirmationTl
      });
    }
  }

  return { phases, milestones, parentScripts, days };
})();

if (typeof module !== 'undefined') {
  module.exports = { FLEX_BRAIN_DATA };
}
