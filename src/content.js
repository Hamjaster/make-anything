// Every word on the site, the deck and the run-of-show lives here.
// Sections read from this file; edit copy here, not in components.

export const EVENT = {
  name: 'Make Anything',
  logo: ['make', 'anything'],
  tagline: 'Generative AI for people who haven’t graduated yet',
  org: 'Skill Development Club',
  length: '90 minute workshop',
  hashtag: '#MakeAnything',
  // Leave name empty to hide every "hosted by" element.
  host: { name: '', role: '', linkedin: '' },
  formUrl: '', // feedback form; its QR shows in the footer and on the last slide when set
  siteUrl: '', // public URL of this site; falls back to window.location
}

// Accent per module. CSS exposes the same values as --m1 … --m5.
export const MODULES = [
  { id: 'works', n: '01', nav: 'How it works', title: 'How it works', color: '#ff7ac6', mins: 12, start: '0:07', line: 'It is not magic. It is ', lineEm: 'prediction', lineEnd: '.' },
  { id: 'prompt', n: '02', nav: 'Prompting', title: 'Prompting', color: '#4d9bff', mins: 15, start: '0:19', line: 'Brief it like a ', lineEm: 'brilliant intern', lineEnd: '.' },
  { id: 'create', n: '03', nav: 'Create', title: 'Create', color: '#b6f24a', mins: 18, start: '0:34', line: 'One sentence. ', lineEm: 'Every medium', lineEnd: '.' },
  { id: 'build', n: '04', nav: 'Build', title: 'Build', color: '#ffc23d', mins: 20, start: '0:52', line: 'Stop asking. Start ', lineEm: 'shipping', lineEnd: '.' },
  { id: 'wisely', n: '05', nav: 'Use it well', title: 'Use it well', color: '#b69cff', mins: 10, start: '1:12', line: 'AI is the intern. ', lineEm: 'You are the editor', lineEnd: '.' },
]

export const HERO = {
  title: 'Make anything.',
  rotatePrefix: 'from',
  rotate: ['one sentence', 'a rough idea', 'your lecture notes', 'a blurry photo', 'zero code'],
  sub: 'You have heard the hype. In 90 minutes you see how AI actually works, how to brief it properly, how it makes images, video and sound, and how it builds a real tool, all demonstrated live and all without switching your own brain off.',
  ctaDeck: 'Open the deck →',
  ctaChallenge: 'Start the 7-day challenge',
  marquee: ['How it works', 'Prompting', 'Images', 'Video', 'Voice + music', 'Building', 'Using it well'],
}

export const HOOK = {
  eyebrow: 'Minute zero · hands up',
  question: 'Have you ever used AI?',
  typed: ['write my assignment intro', 'explain this like I am five', 'make a poster for our society', 'build me a quiz app from my notes'],
  options: [
    { k: 'A', color: '#ff6b6b', title: 'Never, or barely', body: 'Good. You get to skip two years of everyone else’s bad habits.' },
    { k: 'B', color: '#ffc23d', title: 'A few times, to ask things', body: 'Ask, copy, paste. That is using a film studio as a calculator.' },
    { k: 'C', color: '#b6f24a', title: 'I make things with it', body: 'Rare. In the next 90 minutes the whole room sees how that works.' },
  ],
  demo: {
    k: 'Live · the 60-second build',
    title: 'One sentence in. One working app out.',
    body: 'Before any theory, the host types one sentence into an AI builder and the room watches a working quiz app appear. Everything after this explains what you just saw.',
    prompt: 'Build a 5-question quiz about our university with a score at the end and confetti if I get them all right.',
  },
  statement: 'A few years ago you needed a designer, a developer, a video editor and a recording studio. Today you need a clear sentence and good taste. The tools are mostly free. The skill is knowing what to ask for, and when not to trust the answer.',
}

export const AGENDA = {
  eyebrow: 'The 90 minutes',
  title: '90 minutes, seven things you leave with.',
  rows: [
    { time: '0:00', mins: 7, title: 'Hook: the 60-second build', activity: 'Show of hands + a live build from one sentence',
      detail: 'Show of hands: never / a few times / I make things. Then build a quiz app live from one sentence. Promise: by the end, this room will have directed a poster and an app from their seats, and will know how all of it works.',
      leave: 'Proof that the gap between an idea and a finished thing is now one good sentence.' },
    { time: '0:07', mins: 12, module: 'works', activity: 'Be the model, out loud (2 min)',
      detail: 'Next-word prediction, tokens, the context window, why it makes things up, and how image models turn noise into a picture.',
      leave: 'A mental model: it predicts, it does not know.' },
    { time: '0:19', mins: 15, module: 'prompt', activity: 'Fix the lazy prompt, as a room (5 min)',
      detail: 'The CRAFT brief (Context, Role, Ask, Format, Test), before and after prompts, and five follow-ups that fix most bad answers.',
      leave: 'The five-line brief, and proof of what it changes.' },
    { time: '0:34', mins: 18, module: 'create', activity: 'Direct the poster (6 min)',
      detail: 'Images, video, voice and music from text. The anatomy of an image prompt and a video prompt. Why a chatbot that only writes text can still hand you a video, a diagram or a slide deck.',
      leave: 'A poster the room directed, and the six parts of an image prompt.' },
    { time: '0:52', mins: 20, module: 'build', activity: 'Design the app, watch it get built (10 min)',
      detail: 'The ladder from chat to projects to builders to agents. The room designs a small tool and the host builds it live: one strong prompt, three fixes, publish.',
      leave: 'You watched an idea become a working tool, and you know the steps.' },
    { time: '1:12', mins: 10, module: 'wisely', activity: 'Green, yellow, red (3 min)',
      detail: 'Verify, protect your data, follow your course rules, respect consent. Tutor mode instead of answer mode. The skills that get more valuable.',
      leave: 'Three personal rules for using AI.' },
    { time: '1:22', mins: 8, title: 'Commit + Connect', activity: 'Questions, the 7-day challenge, the form',
      detail: 'Q&A, the 7-day challenge for whenever they next get to a device, and the feedback form.',
      leave: 'A 7-day plan for the first week they have access.' },
  ],
}

// ───────────────────────── 01 · How it works ─────────────────────────
export const WORKS = {
  quote: { text: 'Any sufficiently advanced technology is indistinguishable from magic.', by: 'Arthur C. Clarke' },
  afterQuote: 'So let’s open the box. Once you see the trick, you use it ten times better.',
  stat: { big: '2 months', body: 'is roughly how long ChatGPT took to reach 100 million users after its November 2022 launch, according to a widely cited UBS estimate. No consumer app had grown that fast before.' },
  formula: {
    k: 'The whole idea',
    title: 'Generative AI = Data × Prediction × Your prompt',
    note: 'It read a huge share of the internet, learned which piece usually comes next, and now continues whatever you start.',
    parts: [
      { n: '01', t: 'Data', d: 'Billions of pages, pictures, videos and songs. It learned patterns from them. It did not memorise them like a hard drive.' },
      { n: '02', t: 'Prediction', d: 'Given everything so far, what probably comes next? One small piece at a time, thousands of times.' },
      { n: '03', t: 'Your prompt', d: 'The start of the pattern. A vague start gets an average answer. A specific start gets a specific one.' },
    ],
  },
  // "Be the model": pick the next word. p is a rough share out of 100, for the bars.
  predict: {
    k: 'Try it',
    title: 'Be the model: guess the next word',
    sub: 'Shout your guess. This is the entire trick. A language model does exactly this, one small piece at a time, extremely fast.',
    steps: [
      { text: 'The capital of France is', options: [{ w: 'Paris', p: 92 }, { w: 'a', p: 4 }, { w: 'located', p: 3 }, { w: 'Lyon', p: 1 }] },
      { text: 'My favourite thing about university is the', options: [{ w: 'people', p: 31 }, { w: 'freedom', p: 24 }, { w: 'food', p: 18 }, { w: 'library', p: 9 }, { w: 'chaos', p: 4 }] },
      { text: 'The first person to walk on Mars was', options: [{ w: 'Neil', p: 38 }, { w: 'an', p: 22 }, { w: 'Commander', p: 17 }, { w: 'nobody', p: 6 }] },
    ],
    reveals: [
      'Easy. When the pattern is everywhere in the training data, the top guess is nearly always right. That is why it feels like it knows things.',
      'No right answer here, only likely ones. The model rolls weighted dice, so the same prompt gives different answers each time.',
      'Nobody has walked on Mars. But "Neil" is the most likely next word, so a model can confidently write a name. That is a hallucination: a fluent guess with nothing behind it.',
    ],
    temp: {
      label: 'Temperature',
      low: 'Low: always picks the top word. Safe, repeatable, a bit boring.',
      high: 'High: lets unlikely words win more often. Creative, surprising, sometimes nonsense.',
    },
  },
  words: [
    { t: 'Token', d: 'The small piece a model reads and writes. Roughly three quarters of an English word.' },
    { t: 'Context window', d: 'Its short-term memory: everything in this chat that it can see right now. When a chat gets very long, the early parts fall out.' },
    { t: 'Training', d: 'The months of reading that happened before you showed up. It has a cut-off date, and it does not learn from your chat by default.' },
    { t: 'Hallucination', d: 'A confident answer that is wrong. Not a bug you can switch off. It is what prediction looks like when there is no pattern to lean on.' },
    { t: 'Multimodal', d: 'One model that takes in and gives out more than text: images, audio, video, files.' },
    { t: 'Tools', d: 'Extras a model can call: web search, a code runner, an image generator. A model with tools can check, calculate and make things.' },
  ],
  myths: {
    k: 'Myth, then reality',
    title: 'Four things everyone gets wrong',
    hint: 'Tap a card to flip it.',
    cards: [
      { before: 'It knows things.', after: 'It predicts things. Usually the prediction is right, which is exactly why the wrong ones are dangerous.' },
      { before: 'It searches the internet.', after: 'Only when it has a search tool switched on. Without one it answers from memory, with a cut-off date.' },
      { before: 'It remembers me.', after: 'It sees this conversation, plus anything a memory feature saved. Open a new chat and it starts blank.' },
      { before: 'It understands my vague question.', after: 'It fills the gaps with the most average answer on the internet. Specific in, specific out.' },
    ],
  },
  diffusion: {
    k: 'Pictures and video',
    title: 'Images start as noise',
    body: 'Many image and video models are diffusion models. In training they watch pictures dissolve into static and learn to reverse it. To make a new image they start from pure static and remove noise step by step, steering toward your prompt at every step.',
    slider: 'Denoising steps',
    stages: ['Pure noise', 'Blurry shapes', 'Rough composition', 'Details arrive', 'Finished image'],
    prompt: 'a lighthouse on a cliff at sunset',
    note: 'Video works the same way, with one extra job: every frame has to agree with the one before it. That is why hands, text and long shots are the first things to break.',
  },
  activity: {
    k: 'In the room · 2 min',
    title: 'Be the model, out loud',
    steps: [
      'The host reads the start of a sentence. Everyone shouts the next word.',
      'Notice how often the whole room says the same word. That is the pattern a model learns.',
      'Last one: "The first person to walk on Mars was…" Hands up if a name came to mind.',
    ],
    note: 'No devices needed. The guessing game on the site runs on the projector.',
  },
  talk: [
    'Quick question. When ChatGPT answers someone, where do you think the answer comes from? A database? Google? Shout it out.',
    'None of those. It is playing one game, extremely well: guess the next word. That is it. That is the whole trick.',
    'Play it with me. "The capital of France is…" Everyone said Paris. You just did what the model does.',
    'Now a harder one: "The first person to walk on Mars was…" Nobody has. But your brain still offered a name, and so does the model. That is a hallucination. It is not lying. It is guessing fluently.',
    'So remember one line from this module: it predicts, it does not know. Brilliant at patterns, unreliable on facts it never saw.',
    'Images work on the same idea with a different game. Start with TV static, remove a little noise, repeat, and steer toward the prompt each time.',
    'Two minutes, no devices. I read the start of a sentence, you shout the next word. Listen to how often you all say the same thing.',
  ],
}

// ───────────────────────── 02 · Prompting ─────────────────────────
export const PROMPT = {
  statement: ['A lazy prompt gets the internet’s average answer.', 'A good brief gets yours.'],
  intern: 'Imagine a brilliant intern on their first day. They have read everything and know nothing about you, your course, your teacher or your deadline. Whatever you leave out, they will guess.',
  craft: {
    k: 'The brief',
    title: 'C.R.A.F.T.',
    sub: 'Five lines. You will not need all five every time, but a bad answer almost always traces back to a missing one.',
    by: 'One of many prompt checklists. Use any that sticks. The parts are what matter.',
    parts: [
      { l: 'C', t: 'Context', d: 'Who you are and what is going on.', ex: 'I am a second-year business student. My microeconomics midterm is on Friday.' },
      { l: 'R', t: 'Role', d: 'Who you want it to be.', ex: 'Act as a patient tutor who uses everyday examples from Pakistan.' },
      { l: 'A', t: 'Ask', d: 'The one exact job. Start with a verb.', ex: 'Explain price elasticity, then quiz me with five questions, one at a time.' },
      { l: 'F', t: 'Format', d: 'The shape of the answer.', ex: 'Short paragraphs, no jargon, one worked example with numbers.' },
      { l: 'T', t: 'Test', d: 'Do not accept the first draft. Check it and push back.', ex: 'That example was too easy. Give me one at exam level and tell me what students usually get wrong.' },
    ],
  },
  flips: {
    k: 'Before and after',
    title: 'Same task. Different brief.',
    hint: 'Tap a card to flip it. Nobody gets a great answer from five words.',
    cards: [
      { before: 'explain photosynthesis', after: 'I am a first-year biology student revising for a quiz tomorrow. Explain photosynthesis in five steps, with one everyday comparison per step, then ask me three questions to check I understood.' },
      { before: 'write a cover letter', after: 'Act as a recruiter for a marketing internship. Here is the job post and here is my CV [paste both]. Write a 150-word cover letter in my voice: direct, no clichés. Use only facts from my CV, then list anything you had to guess.' },
      { before: 'give me startup ideas', after: 'I am a CS student in Islamabad with free weekends and no budget. Give me five small tools I could build in a month for students on my campus. For each: the problem, who pays, and the riskiest assumption.' },
    ],
  },
  builder: {
    k: 'Live in the room',
    title: 'Build the prompt together',
    sub: 'The room calls out each line and the host types it. An empty box uses the example.',
    fields: [
      { id: 'context', label: 'Context: who are you, what is going on', ph: 'I am a second-year CS student with a data structures exam on Monday' },
      { id: 'role', label: 'Role: who should it be', ph: 'a patient tutor who explains with real-life examples' },
      { id: 'ask', label: 'Ask: the exact job', ph: 'explain linked lists, then quiz me one question at a time' },
      { id: 'format', label: 'Format: the shape of the answer', ph: 'short paragraphs, one diagram in text, no jargon' },
    ],
    // {context} etc. are replaced with the field values.
    template: '{context}.\n\nAct as {role}.\n\nYour job: {ask}.\n\nFormat: {format}.\n\nBefore you answer, ask me up to three questions if anything is unclear. If you are not sure about a fact, say so instead of guessing.',
    copy: 'Copy prompt',
    open: [
      { label: 'Open ChatGPT ↗', url: 'https://chatgpt.com' },
      { label: 'Open Claude ↗', url: 'https://claude.ai' },
      { label: 'Open Gemini ↗', url: 'https://gemini.google.com' },
    ],
  },
  followups: {
    k: 'The T in CRAFT',
    title: 'Five follow-ups that fix most answers',
    sub: 'The first answer is a draft. The conversation is where the quality comes from.',
    items: [
      'Ask me three questions before you answer.',
      'Give me three different versions and say what each one trades off.',
      'Be a harsh critic. What is weak or wrong in this?',
      'Shorter. Cut it in half and keep only what I would lose marks without.',
      'How sure are you? Mark anything I should double-check.',
    ],
  },
  moves: {
    k: 'Power moves',
    title: 'Four habits that separate good users from everyone else',
    items: [
      { t: 'Give it the material', d: 'Paste the notes, the rubric, the job post. It works from what it can see, so show it.' },
      { t: 'Show an example', d: 'One sample of the style you want beats a paragraph describing it.' },
      { t: 'Let it interview you', d: 'Tell it to ask questions first. You will get an answer for you, not for everyone.' },
      { t: 'Start a new chat', d: 'When a conversation goes off track, a clean start with a better brief beats arguing.' },
    ],
  },
  activity: {
    k: 'In the room · 5 min',
    title: 'Fix the lazy prompt',
    steps: [
      'The host types a lazy prompt on screen: "write a speech". The room reads the answer.',
      'Two minutes with your neighbour: which CRAFT lines are missing? What would you add?',
      'Shout them out. The host types the room’s brief into the prompt builder on the site and runs it.',
      'Compare the two answers on screen. Which one would you actually use?',
    ],
    note: 'No devices needed. Everything runs on the projector.',
  },
  talk: [
    'Hands up if you have ever heard someone say "I tried AI and it was rubbish". I promise you their question was under ten words.',
    'Picture a brilliant intern on day one. They have read every book in the library. They know nothing about you. If you say "write a cover letter", they have to guess the job, your experience and your voice. So they guess average.',
    'The fix is a brief. Five lines: Context, Role, Ask, Format, Test. CRAFT.',
    'Watch the same task twice. "Explain photosynthesis" gives you a Wikipedia paragraph. Now tell it you are a first-year with a quiz tomorrow and want five steps, comparisons and a self-test. Totally different answer, same model.',
    'The T matters most. Nobody good stops at the first reply. "Be harsher." "Give me three versions." "What did you guess?" It is a conversation, not a vending machine.',
    'One trick I use every day: tell it to ask you three questions before it answers.',
    'Five minutes. I type a lazy prompt. You and your neighbour work out what is missing, shout it out, and we run both versions on screen.',
  ],
}

// ───────────────────────── 03 · Create ─────────────────────────
export const CREATE = {
  statement: ['Text was the demo.', 'Now it makes everything.'],
  // tools: free tiers and limits change often; the run-of-show tells the host to re-check.
  mediums: [
    { id: 'image', t: 'Images', d: 'Posters, product shots, illustrations, thumbnails, edits of your own photos.', tools: [
      { name: 'ImagineArt', url: 'https://www.imagine.art' }, { name: 'ChatGPT', url: 'https://chatgpt.com' }, { name: 'Gemini', url: 'https://gemini.google.com' }, { name: 'Midjourney', url: 'https://www.midjourney.com' }, { name: 'Ideogram', url: 'https://ideogram.ai' }], tip: 'Need words inside the picture? Put the exact text in quotes.' },
    { id: 'video', t: 'Video', d: 'Short clips from a sentence, or from a still image you bring to life.', tools: [
      { name: 'ImagineArt', url: 'https://www.imagine.art' }, { name: 'Seedance in Dreamina', url: 'https://dreamina.capcut.com' }, { name: 'Kling', url: 'https://klingai.com' }, { name: 'Runway', url: 'https://runwayml.com' }], tip: 'Make the perfect still first, then animate it. Cheaper and far more controllable.' },
    { id: 'voice', t: 'Voice', d: 'Narration, dubbing into other languages, audio versions of your notes.', tools: [
      { name: 'ElevenLabs', url: 'https://elevenlabs.io' }, { name: 'NotebookLM', url: 'https://notebooklm.google.com' }], tip: 'NotebookLM turns your lecture notes into a two-host podcast you can revise to.' },
    { id: 'music', t: 'Music', d: 'A full song with vocals, a jingle, or background music for your video.', tools: [
      { name: 'Suno', url: 'https://suno.com' }, { name: 'Udio', url: 'https://www.udio.com' }], tip: 'Genre + mood + instruments + what it is about. Then write the chorus yourself.' },
  ],
  image: {
    k: 'Anatomy',
    title: 'Six parts of an image prompt',
    sub: 'Hover or tap a part to see it in the prompt. Vague prompts give stock-photo results. Each part you add takes one decision away from the model.',
    parts: [
      { t: 'Subject', d: 'Who or what, with one or two specific details.', ex: 'a university student in a denim jacket holding a paper coffee cup' },
      { t: 'Setting', d: 'Where and when.', ex: 'on a rooftop in Islamabad at golden hour, Margalla Hills behind' },
      { t: 'Style', d: 'The medium and the look.', ex: 'candid editorial photograph, 35mm film look' },
      { t: 'Lighting', d: 'The biggest lever on mood.', ex: 'warm low sun from the left, soft shadows' },
      { t: 'Composition', d: 'Where the camera is and what it frames.', ex: 'medium shot at eye level, shallow depth of field' },
      { t: 'Format', d: 'Shape and any text you want in it.', ex: 'vertical 4:5, empty sky at the top for a headline' },
    ],
  },
  posterBuilder: {
    k: 'Room demo · 6 min',
    title: 'Direct the poster',
    intro: 'The room is the art director. Pick something real, like a society’s next event, and vote on every choice by show of hands. The host fills the blanks and generates it on screen.',
    fields: [
      { id: 'event', label: 'What is it for', ph: 'our robotics society’s open night' },
      { id: 'headline', label: 'Exact headline text', ph: 'ROBOTS AFTER DARK' },
      { id: 'details', label: 'Date and place line', ph: 'Friday 7 PM · Main Auditorium' },
      { id: 'subject', label: 'Main picture', ph: 'a small friendly robot holding a neon sign' },
    ],
    styles: ['Bold flat illustration', 'Retro 80s print', 'Clean minimal', 'Collage and cut paper', 'Cinematic photo', 'Hand-drawn doodle'],
    palettes: ['Hot pink and black', 'Electric blue and white', 'Lime and deep green', 'Sunset orange and purple', 'Black and white'],
    template: 'A poster for {event}. Main picture: {subject}. Style: {style}, colour palette of {palette}. Large headline text that reads exactly "{headline}" at the top, and a smaller line that reads exactly "{details}" at the bottom. Vertical 4:5 format, strong contrast, plenty of empty space around the text so it is easy to read from far away.',
    fixes: [
      'Fix the spelling. The headline must read exactly "{headline}".',
      'Keep everything, but make the headline twice as big.',
      'Same poster in a square format for Instagram.',
      'Simplify the background so the text is easier to read.',
    ],
    steps: [
      { t: 'Vote', d: 'Event, headline, picture, style. Hands up for each.', m: '2 min' },
      { t: 'Generate', d: 'The host pastes the prompt into an image tool.', m: '1 min' },
      { t: 'Call two fixes', d: 'Spelling, size, colours. Say exactly what to change.', m: '2 min' },
      { t: 'Judge it', d: 'Would you stop and read this poster?', m: '1 min' },
    ],
  },
  video: {
    k: 'Video',
    title: 'A video prompt is a shot list',
    sub: 'Describe one shot, the way a director would. One subject, one action, one camera move.',
    parts: [
      { t: 'Shot', ex: 'Slow push-in, close-up' },
      { t: 'Subject', ex: 'a paper plane on a classroom desk' },
      { t: 'Action', ex: 'lifts off and glides out of the open window' },
      { t: 'Mood', ex: 'morning light, dust in the air, quiet piano' },
    ],
    workflow: [
      { t: 'Make the still', d: 'Get the first frame perfect in an image tool.' },
      { t: 'Animate it', d: 'Upload it to a video tool and describe only the motion.' },
      { t: 'Add sound', d: 'Voice, music, or a model that generates audio with the clip.' },
      { t: 'Stitch', d: 'Join 3 to 5 short clips in any editor. Short shots hide the flaws.' },
    ],
  },
  // The insight the host wants to land: a text model makes media by writing code.
  code: {
    k: 'The part nobody tells you',
    title: 'A chatbot can make a video. It does it by writing code.',
    body: 'Claude has no video model inside it. Ask it for a motion graphic and it writes the animation as code, renders it, and hands you an MP4. The same trick gives you slides, diagrams, charts, games and whole websites. If a thing can be described in code, a text model can make it.',
    rule: 'Text in → code out → anything.',
    items: [
      { t: 'Motion video', how: 'HTML + animation code, rendered frame by frame', ask: 'Make a 15-second animated explainer of how photosynthesis works.' },
      { t: 'Diagram', how: 'SVG or diagram code', ask: 'Draw the water cycle as a labelled diagram.' },
      { t: 'Chart', how: 'A few lines of plotting code', ask: 'Turn this table of my expenses into a bar chart.' },
      { t: 'Slide deck', how: 'A document written as code, exported as slides', ask: 'Turn my notes into 8 slides with speaker notes.' },
      { t: 'Website', how: 'HTML, CSS and JavaScript', ask: 'Build a one-page site for our society.' },
      { t: 'Game', how: 'JavaScript on a canvas', ask: 'Make a snake game where the food is my course codes.' },
      { t: 'Spreadsheet', how: 'Formulas and tables', ask: 'Build me a monthly budget tracker with totals.' },
      { t: 'And real footage', how: 'It calls an image or video model as a tool', ask: 'Generate a cinematic clip of a paper plane leaving a classroom.' },
    ],
    note: 'Two routes to the same result: write code that draws it, or call a specialist model that generates it. The best assistants now do both from one chat.',
  },
  rules: {
    title: 'You bring the idea. It brings the hands.',
    items: [
      'Never use a real person’s face or voice without their permission.',
      'Say exactly what to change. “Make it better” changes everything.',
      'Generate three, pick one. Choosing is the skill.',
    ],
  },
  talk: [
    'So far everything was text. Now watch what one sentence does in four different tools.',
    'Image first. I will type a lazy prompt: "student on a rooftop". Fine. Generic. Now I add setting, style, lighting, composition. Same idea, and suddenly it looks like someone shot it on purpose.',
    'The secret with video: do not start with video. Make the perfect still image, then tell the video model only what should move.',
    'Here is my favourite fact in this whole workshop. Claude cannot generate video. It has no video model. And yet you can ask it for an animated explainer and get an MP4. How?',
    'It writes code. It writes the animation as a small web page, plays it, records it and gives you the file. Same trick for slides, diagrams, games, websites.',
    'So when someone says "ChatGPT only does text", you now know better. If it can be written as code, a text model can make it. And for real footage, it picks up a video model like a tool.',
    'Six minutes. You are the art director, I am the hands. Pick a real event, vote on the picture, the style and the colours, and then tell me exactly what to fix.',
  ],
}

// ───────────────────────── 04 · Build ─────────────────────────
export const BUILD = {
  statement: ['Asking gets you an answer.', 'Building gets you a tool.'],
  ladder: {
    k: 'The ladder',
    title: 'Four levels. Most people never leave the first.',
    sub: 'Tap a level. Each one up means AI does more of the work and you do more of the directing.',
    levels: [
      { n: '1', t: 'Chat', d: 'You ask, it answers, you copy and paste.', ex: 'Explain this lecture slide.', you: 'You do the work between answers.' },
      { n: '2', t: 'Teach it your stuff', d: 'Projects, custom assistants and notebooks that hold your files and your instructions.', ex: 'A study buddy that has every lecture from your semester and quizzes you weekly.', you: 'You set it up once and reuse it.' },
      { n: '3', t: 'Build a tool', d: 'Describe an app and get a working one, with a link anyone can open.', ex: 'A flashcard app made from your own notes.', you: 'You direct and test. It writes all the code.' },
      { n: '4', t: 'Agents', d: 'You give a goal. It plans, uses tools, checks its own work and keeps going.', ex: 'Research ten scholarships I qualify for and put the deadlines in a table.', you: 'You set the goal and review the result.' },
    ],
  },
  agent: {
    k: 'What an agent is',
    title: 'Agent = model + tools + a loop',
    body: 'A chatbot answers once. An agent keeps going: it thinks, takes an action with a tool, looks at what happened and decides what to do next, until the job is done.',
    loop: ['Think', 'Act', 'Look', 'Repeat'],
    tools: ['Search the web', 'Read your files', 'Write and run code', 'Use a browser', 'Call other AI models'],
    warning: 'More freedom means more ways to go wrong. Give agents small, checkable jobs and read what they did.',
  },
  // True story of this site. Keep it honest if the process changes.
  meta: {
    k: 'Proof · this website',
    title: 'This site was built by AI agents from one prompt',
    body: 'The host typed a single message into Claude Code. It studied the previous workshop’s site, planned this workshop, wrote the content, then handed the build to five sub-agents working in parallel.',
    steps: [
      { t: 'One prompt', d: '"Open this website, scroll it, and make another version for a workshop on generative AI for young people. Plan it, then spawn sub-agents to build it. Go end to end."' },
      { t: 'It looked', d: 'It opened the old site in a browser, scrolled every screen and read the design.' },
      { t: 'It planned', d: 'Five modules, the timings, every activity and every word you are reading.' },
      { t: 'It delegated', d: 'Five agents built different sections at the same time, each in its own files.' },
      { t: 'A human checked', d: 'The host read it, fixed what was off and decided what stays. That part is not optional.' },
    ],
  },
  tools: [
    { name: 'v0', by: 'by Vercel', url: 'https://v0.app', d: 'Clean, modern apps with real code you can grow into. Pick it if you want to learn web dev.', pub: 'your-app.vercel.app' },
    { name: 'Lovable', by: 'lovable.dev', url: 'https://lovable.dev', d: 'Chat your way to a full app, no code at all. Pick it if you just want it live.', pub: 'your-app.lovable.app' },
    { name: 'Claude', by: 'artifacts', url: 'https://claude.ai', d: 'Ask for an app inside the chat and it appears next to the conversation. Fastest for small tools.', pub: 'a share link' },
  ],
  toolsNote: 'All three have free plans with a handful of messages a day, so the first prompt has to count.',
  appBuilder: {
    k: 'Room demo · 10 min',
    title: 'Design the app, watch it get built',
    intro: 'The room picks a small tool students would actually use and decides what it does. The host builds it on screen: one strong prompt, three fixes, publish.',
    ideas: [
      { id: 'quiz', t: 'Quiz me', what: 'a quiz app that tests me on my own notes', features: 'Paste-in box for my notes, 10 multiple-choice questions made from them, instant feedback after each answer, a score screen at the end with the topics I got wrong.' },
      { id: 'flash', t: 'Flashcards', what: 'a flashcard app for one of my courses', features: 'Cards that flip on tap, "got it" and "again" buttons, a progress bar, and cards I miss come back more often.' },
      { id: 'budget', t: 'Budget tracker', what: 'a monthly budget tracker for a student', features: 'Add an expense with amount and category, a monthly total, a simple chart by category, and a warning when I pass my limit.' },
      { id: 'plan', t: 'Study planner', what: 'a study planner for exam week', features: 'I enter my exams and dates, it makes a day-by-day revision plan, I can tick off sessions, and it shows a countdown to each exam.' },
      { id: 'event', t: 'Event page', what: 'a sign-up page for our society’s next event', features: 'Event title, date, place and a short description, a sign-up form with name and email, and a live count of how many people have joined.' },
    ],
    fields: [
      { id: 'who', label: 'Who is it for', ph: 'me and my classmates in BBA semester 3' },
      { id: 'course', label: 'Subject or topic', ph: 'Financial Accounting' },
    ],
    vibes: ['Minimal and calm', 'Bold and graphic', 'Playful and colourful', 'Dark and techy'],
    template: 'Build {what}. It is for {who}. Topic: {course}.\n\nFeatures: {features}\n\nStyle: {vibe}. Big buttons, works perfectly on a phone, no login needed.\n\nKeep everything on one page. Save my data in the browser so it is still there when I come back. Do not add features I did not ask for.',
    steps: [
      { t: 'Pick an idea', d: 'Show of hands. Most votes wins.', m: '1 min' },
      { t: 'Paste the prompt', d: 'The host runs it in a builder.', m: '2 min' },
      { t: 'Test it together', d: 'The room says what to click. Find what is broken.', m: '2 min' },
      { t: 'Call 3 fixes', d: 'Three follow-ups, max. The room words them.', m: '4 min' },
      { t: 'Publish', d: 'A live link, built in ten minutes.', m: '1 min' },
    ],
    followups: [
      'This button does nothing when I tap it: [which one]. Fix it.',
      'Make it look great on a phone. Bigger tap targets, no sideways scrolling.',
      'Add a reset button that clears everything after asking me to confirm.',
      'When there is no data yet, show a friendly empty state that tells me what to do first.',
      'Explain how this app works in five bullet points, so I understand what you built.',
    ],
  },
  rules: {
    title: 'It writes the code. You own the result.',
    items: [
      'Describe what it should do, not how to code it.',
      'Test like a user. Report bugs like a user: what you did, what happened, what you expected.',
      'Small and finished beats big and broken.',
    ],
  },
  talk: [
    'Everything so far, AI gave you an answer. For the next twenty minutes it gives you a tool.',
    'Four levels. Level one is chat: ask, copy, paste. Most people live here forever.',
    'Level two: teach it your stuff. Give it your whole semester once and it becomes your study buddy.',
    'Level three is where it gets fun. Describe an app in plain language and get a working one with a link. People call it vibe coding.',
    'Level four is agents. A chatbot answers once. An agent keeps going: think, act, look, repeat. Give it a goal and tools and it works through the steps.',
    'Want proof? This website. I typed one message. It opened our last workshop’s site, planned this session, wrote the content, then split the build across five agents working at the same time. I checked it and fixed things. That last step matters.',
    'Ten minutes, and you are the product team. Vote on a tool you would really use, tell me what it should do, and I will build it in front of you. Then you find the bugs.',
  ],
}

// ───────────────────────── 05 · Use it well ─────────────────────────
export const WISELY = {
  statement: ['Use it to think more.', 'Not to think less.'],
  sort: {
    k: 'In the room · 3 min',
    title: 'Green, yellow or red?',
    sub: 'Vote with your hand. The host taps the room’s answer to see where it lands.',
    labels: { green: 'Go', yellow: 'Check the rules first', red: 'Do not' },
    cards: [
      { s: 'Asking AI to quiz you the night before an exam.', v: 'green', why: 'That is a private tutor. It makes you do the thinking.' },
      { s: 'Submitting an AI-written essay as your own work.', v: 'red', why: 'It is dishonest, your teacher can usually tell, and you paid fees to learn the thing you just skipped.' },
      { s: 'AI drafts an outline, you write and rewrite the essay yourself.', v: 'yellow', why: 'Fine in some courses, banned in others. Read the policy or ask. If in doubt, say how you used it.' },
      { s: 'Cloning a friend’s voice for a prank video.', v: 'red', why: 'No face or voice without consent. A joke to you can be a real problem for them.' },
      { s: 'Pasting your group’s phone numbers and ID card photos into a chatbot.', v: 'red', why: 'Never paste what you would not post publicly: passwords, IDs, other people’s details.' },
      { s: 'Citing a statistic AI gave you without opening the source.', v: 'red', why: 'It may not exist. If you cannot find the source yourself, you cannot use the number.' },
      { s: 'Using an AI image in your society’s poster.', v: 'yellow', why: 'Usually fine. Check it does not copy a real brand, artist or person, and that the tool allows your use.' },
      { s: 'Asking AI to explain a concept three different ways until one clicks.', v: 'green', why: 'This is the best use there is. Infinite patience, zero judgement.' },
    ],
  },
  rules: {
    k: 'Five rules',
    title: 'The short version',
    items: [
      { t: 'Verify', d: 'If it matters, check it against a real source. Fluent is not the same as true.' },
      { t: 'Protect', d: 'No passwords, ID numbers, private chats or other people’s data in a prompt.' },
      { t: 'Disclose', d: 'Follow your course rules and be honest about how you used it.' },
      { t: 'Consent', d: 'Never generate a real person’s face or voice without their permission.' },
      { t: 'Own it', d: 'Your name is on the work. "The AI said so" has never saved anyone.' },
    ],
  },
  tutor: {
    k: 'Answer mode vs tutor mode',
    title: 'One prompt that changes how you study',
    sub: 'Answer mode gives you the solution and you learn nothing. Tutor mode makes you do the thinking. This is the prompt that switches it on.',
    prompt: 'Act as my tutor for [subject]. Do not give me answers. Ask me one question at a time, wait for my reply, then tell me what I got right and what I missed. If I am stuck, give me a hint, not the solution. Start by asking what I already know about [topic].',
    compare: [
      { mode: 'Answer mode', you: 'Solve this for me.', result: 'A finished answer. Nothing sticks. The exam finds out.' },
      { mode: 'Tutor mode', you: 'Quiz me and make me explain it.', result: 'Slower tonight. Much faster in the exam hall.' },
    ],
  },
  skills: {
    k: 'What gets more valuable',
    title: 'When everyone has the same tools, these are the difference',
    items: [
      { t: 'Taste', d: 'Knowing which of the ten versions is the good one.' },
      { t: 'Good questions', d: 'A clear brief is now a professional skill.' },
      { t: 'Knowing your field', d: 'You can only catch a wrong answer in a subject you understand.' },
      { t: 'Checking', d: 'The habit of asking "how do we know that is true?"' },
      { t: 'Finishing', d: 'AI makes starting free. People who ship still stand out.' },
    ],
  },
  pledge: {
    k: 'Before you go · 2 min',
    title: 'Pick the room’s three rules',
    sub: 'Hands up for each one. The host taps the top three. Then tell your neighbour which one is yours.',
    options: [
      'I check facts before I repeat them.',
      'I write my own first draft, then ask for critique.',
      'I use tutor mode before exams.',
      'I never paste private data.',
      'I say when I used AI.',
      'I never fake a real person.',
      'I finish and share one thing a week.',
    ],
    max: 3,
  },
  talk: [
    'Last module, and honestly the one that decides whether this helps you or hurts you.',
    'Quick game. I read a situation, you vote with your hand: green, yellow or red.',
    '"Submitting an AI essay as your own." Red, obviously. But here is the real reason: you are paying to learn the exact thing you just skipped.',
    'Remember module one: it predicts, it does not know. So anything that matters, you verify. If you cannot find the source yourself, you cannot use the number.',
    'There are two ways to use this in your studies. Answer mode: "solve this." Tutor mode: "quiz me and make me explain." One makes you weaker every week. The other is the best private tutor in history, for free.',
    'People ask if AI will take their job. I do not know. What I do know: everyone now has the same tools. What is left is taste, good questions, knowing your field, and actually finishing things.',
    'Two minutes. Hands up for each rule and we keep the room’s top three. Then turn to your neighbour and tell them the one you will actually follow.',
  ],
}

// ───────────────────────── After the workshop ─────────────────────────
export const CHALLENGE = {
  eyebrow: 'After the workshop',
  title: ['The 7-day ', 'maker', ' challenge'],
  sub: 'For the first week you can get to a device: a lab computer, a library PC, a family phone. The free plans are enough. One small thing a day.',
  days: [
    'Rewrite one real task as a CRAFT prompt and save it somewhere you will find it.',
    'Use tutor mode on one lecture. Let it quiz you until you can explain it back.',
    'Make an image for something real: a poster, a banner, a birthday card.',
    'Make ten seconds of video, a voiceover or a song. Start from a still if you want control.',
    'Build a tiny tool with an AI builder and publish the link.',
    'Catch it lying: fact-check one AI answer against a real source and note what was wrong.',
    'Share what you made and teach one friend one trick from this week.',
  ],
  done: 'You did it. Now post what you made. ' + '#MakeAnything',
}

export const FOOTER = {
  keep: { k: 'Keep this site', body: 'Open it later on any device you can get to. Every prompt and builder from today is here, free, with no account.' },
  form: { k: 'Before you go', title: 'Fill in the form', body: 'Takes two minutes ↗' },
  hostK: 'Connect with your host',
  linksK: 'Links',
  links: [
    { t: 'ChatGPT', url: 'https://chatgpt.com' },
    { t: 'Claude', url: 'https://claude.ai' },
    { t: 'Gemini', url: 'https://gemini.google.com' },
    { t: 'NotebookLM (study from your own notes)', url: 'https://notebooklm.google.com' },
    { t: 'ImagineArt (images and video)', url: 'https://www.imagine.art' },
    { t: 'ElevenLabs (voice)', url: 'https://elevenlabs.io' },
    { t: 'Suno (music)', url: 'https://suno.com' },
    { t: 'v0 by Vercel (AI app builder)', url: 'https://v0.app' },
    { t: 'Lovable (AI app builder)', url: 'https://lovable.dev' },
    { t: 'Workshop deck', url: '#deck' },
    { t: 'Facilitator run-of-show', url: '#plan' },
  ],
  big: ['GO MAKE', 'THINGS'],
  marquee: 'Make anything ✦ ',
  credit: 'Built by AI agents, checked by a human',
}

// ───────────────────────── Run-of-show extras ─────────────────────────
export const PLAN = {
  before: [
    'Projector and HDMI/USB-C adapter tested. Open the deck in Chrome and press F for full screen.',
    'Nobody in the room has a device. Every demo runs from your laptop on the projector, so be signed in to one chatbot, one image tool and one builder before you start.',
    'The day before, re-check the free plan of every tool you will demo. Limits and model names change monthly.',
    'Test the room Wi-Fi with an image tool and a builder from your laptop. Have a phone hotspot ready.',
    'Pre-generate one poster and one mini app as a backup, in case a tool is slow on the day. The room cannot fall back on their own screens.',
    'Rehearse the 60-second build twice. Keep the finished version open in a second tab.',
    'Put the form link in content.js (EVENT.formUrl) and your name in EVENT.host so the QRs and host card appear.',
  ],
  cuts: 'Only 60 minutes? Cut in this order: the video shot list (keep the "it writes code" reveal), the ladder detail in Build (keep the exercise), the glossary in How it works. Shorten the app build to 6 minutes. Never cut the room demos; watching it happen is the point.',
  keys: '← → move · F full screen · N speaker notes · O overview · S start/pause timer · R reset timer',
}
