// Deck-only slides added after the first version: what AI is, Jev, voice, music, video, model vs harness,
// young builders, and how to start for free. Facts were checked on 4 December 2026; each `src` says who
// reported a number. Tools and free tiers change monthly, so re-check before every session.

const yt = (id, start = 0) => ({ kind: 'youtube', id, start })

// ───────── 01 · How it works ─────────
export const WHAT_AI = {
  k: 'Start here',
  title: 'What even is AI?',
  sub: 'Four words people use as if they were the same thing. Each one sits inside the one before.',
  rings: [
    { t: 'Artificial intelligence', d: 'Any machine doing something that looks smart.', ex: 'A chess computer, a spam filter, a map app picking your route.' },
    { t: 'Machine learning', d: 'Nobody writes the rules. The machine learns them from examples.', ex: 'Show it a million emails marked spam or not spam.' },
    { t: 'Deep learning', d: 'Learning with huge layered networks, loosely inspired by the brain.', ex: 'Face unlock, voice typing, self-driving cameras.' },
    { t: 'Generative AI', d: 'Deep learning that makes new things: text, images, video, sound, code.', ex: 'ChatGPT, Claude, Gemini, image and video generators.' },
  ],
  note: 'An LLM (large language model) is the text kind of generative AI. Everything today is about that inner circle, with one detour.',
  notes: [
    'Before anything else: what is AI? People say AI, machine learning and ChatGPT as if they were one thing. They are boxes inside boxes.',
    'The old way: a human writes the rules. If the email says "you won a prize", mark it spam. The new way: show the machine a million examples and let it work out the rules itself. That is machine learning.',
    'Generative AI is the newest, smallest circle: models that do not just label things, they make new things. An LLM, a large language model, is the kind that makes text.',
  ],
}

export const JEV = {
  k: 'Not every model writes',
  title: 'Some models only pick an answer',
  sub: 'Jev, released by TypeSafe AI in September 2026, never writes a sentence. You give it text and a question with fixed options. It gives back a choice and how sure it is.',
  compare: [
    { t: 'A language model', tag: 'Essay answer', d: 'Writes its answer one small piece at a time. Flexible, slower, costs more per answer.', ex: 'This message looks like a scam because the sender is asking for a gift card and…' },
    { t: 'A classification model', tag: 'Multiple choice', d: 'Scores every option you allowed at once and shades one bubble. No writing, so it is far quicker.', ex: 'Scam: 97%   Not scam: 3%' },
  ],
  speed: {
    big: '5 to 18×',
    body: 'faster than a language model on the same sorting task, according to engineers who tested it at launch. TypeSafe’s own figure is far higher. Independent tests also found small purpose-built classifiers that beat it, so "fast" here means fast next to an LLM.',
  },
  uses: ['Is this message spam or a scam?', 'Which team should this complaint go to?', 'Is this comment safe to show?', 'Should the AI agent be allowed to do this action?'],
  limits: 'It cannot write, explain itself or do maths. And "always one of your options" is not the same as "always right".',
  analogy: 'ChatGPT writes the essay. Jev shades one bubble on a sheet you designed.',
  notes: [
    'Quick detour, because not every AI model writes. In September a company called TypeSafe released a model called Jev that took developers by storm, and it cannot write a single sentence.',
    'Think of an exam. ChatGPT answers the essay question. Jev fills in a multiple choice bubble sheet that you designed: spam or not spam, urgent or not urgent, and it tells you how sure it is.',
    'Why is it fast? A language model writes its answer one small piece at a time. Jev scores all your options in one go. Engineers who tested it reported five to eighteen times faster. The company claims much more, so I am giving you the outside number.',
    'Where is it used? Sorting. Is this a scam, which team gets this complaint, should the AI agent be allowed to press that button. Millions of small decisions that do not need an essay.',
    'And the honest limit: it always picks one of your options, but it can still pick the wrong one.',
  ],
}

// ───────── 03 · Create ─────────
export const VOICE = {
  k: 'Voice',
  title: 'Which one is the human?',
  sub: 'One of these two clips is a real person. The other is a clone of that same voice.',
  // ElevenLabs' own v4 launch samples (elevenlabs.io). Labels were matched from the page layout: play both once before the session.
  tracks: [
    { label: 'Clip A', src: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/tnlwatdpuu.mp3', answer: 'The real person', credit: 'ElevenLabs v4 launch page' },
    { label: 'Clip B', src: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/l4cmwc9byzm.mp3', answer: 'AI clone (Eleven v4)', credit: 'ElevenLabs v4 launch page' },
    { label: 'Same voice, in Spanish', src: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/hp5379xtxo.mp3', answer: 'AI. The speaker never said this.', credit: 'ElevenLabs v4 launch page' },
    { label: 'A laugh', src: 'https://cdn.sanity.io/files/1tz0y077/production/c8037b9262ef41688c9d62d1ab5139ad589bcd41.wav', answer: 'AI. Generated laughter and breaths.', credit: 'Sesame research samples' },
  ],
  notes: [
    'Voice. I am going to play two clips. One is a real person. One is a machine copying them. Vote with your hand.',
    'Then the same voice speaking Spanish, a language the speaker never recorded. And a laugh that no human laughed.',
    'A minute of your voice from a video you posted is enough to make a copy. Hold that thought for the last module.',
  ],
}

export const URDU = {
  k: 'Voice · in Urdu',
  title: 'It speaks Urdu now. Some of it is made here.',
  items: [
    { k: 'Global', t: 'ElevenLabs', d: 'Its newest models speak Urdu among more than 90 languages. Free plan: about 10,000 characters a month.' },
    { k: 'Made in Pakistan', t: 'Uplift AI', d: 'A Pakistani startup built for Urdu, with Sindhi, Balochi and regional voices recorded in Karachi, Lahore, Quetta and Islamabad. Khan Academy used it to dub about 2,500 Urdu videos.' },
    { k: 'Close to home', t: 'A speech from jail', d: 'In December 2023 PTI played a speech in Imran Khan’s cloned voice, written from notes he sent from prison and labelled as AI. More than 4.5 million people watched.' },
  ],
  // Uplift AI's own public voice previews (upliftai.org/text-to-speech/urdu), saved in public/media.
  sample: { label: 'Cricket commentator · Uplift AI voice', src: './media/uplift-cricket.mp3' },
  samples: [
    { label: 'Cricket commentator', src: './media/uplift-cricket.mp3', answer: 'AI. Urdu voice by Uplift AI, built in Pakistan.' },
    { label: 'Street vendor', src: './media/uplift-vendor.mp3', answer: 'AI. The thela-wala never existed.' },
    { label: 'Documentary narrator', src: './media/uplift-narrator.mp3', answer: 'AI. Uplift AI narration voice.' },
    { label: 'Prime time news anchor', src: './media/uplift-anchor.mp3', answer: 'AI. Uplift AI news voice.' },
  ],
  notes: [
    'And it is not only English. The newest voice models speak Urdu, and one of the best Urdu voice companies, Uplift AI, is Pakistani. Khan Academy used it to dub about two and a half thousand lessons into Urdu.',
    'You have probably already heard an AI voice in Pakistani politics: the 2023 speech in Imran Khan’s cloned voice, made from notes he sent from jail and labelled as AI.',
    'Listen to this Urdu cricket commentary. No commentator ever said these words. A model built in Pakistan generated them.',
  ],
}

export const MUSIC = {
  k: 'Music',
  title: 'These songs have no singer',
  stat: { big: '97%', body: 'of people could not tell fully AI-made music from human-made music in a survey of 9,000 listeners across 8 countries (Deezer and Ipsos, November 2025).' },
  // Play 20 to 30 seconds of each. All are public uploads on YouTube.
  tracks: [
    { ...yt('NdWX0QmnM8M'), t: 'IngaRose, "Celebrate Me"', d: 'Made with Suno. Number 1 on the US and global iTunes charts in April 2026.' },
    { ...yt('mUQCcfcpTek'), t: 'Xania Monet, "How Was I Supposed to Know?"', d: 'Made with Suno, lyrics by a human poet. First AI act on a Billboard radio chart, then a record deal reported at $3 million.' },
    { ...yt('eQJ9IWoclhk'), t: 'The Velvet Sundown, "Dust on the Wind"', d: 'A band that does not exist. Over 500,000 monthly Spotify listeners before it admitted it was AI.' },
    { ...yt('1uW_AUwEv-0'), t: 'King Willonius, "BBL Drizzy"', d: 'A comedian made it with Udio. A star producer sampled it: the first cleared sample of an AI track.' },
    { ...yt('qmdTRtZZXxQ'), t: '"Chai Ki Tapri"', d: 'A viral Hindi song made with Soundverse, an Indian tool.' },
  ],
  caveat: 'The big record labels sued the music AI companies for training on their songs. Some have since signed licensing deals; other cases are still in court.',
  notes: [
    'Music. In a survey of nine thousand people, ninety seven percent could not tell AI music from human music. Let us test this room.',
    'This one hit number one on iTunes this April. There is no singer. A person typed a description and picked the best take.',
    'Notice who made these: a poet, a comedian. People with something to say and no studio. That is the pattern of this whole workshop.',
    'It is also a legal fight. The record labels sued, because these models learned from their songs. Some have now made deals, some are still in court.',
  ],
}

export const SPAGHETTI = {
  k: 'Video · then and now',
  title: 'Same prompt. Three years apart.',
  sub: '"Will Smith eating spaghetti" became the unofficial test for every new video model.',
  left: { ...yt('XQr4Xklqzw8'), tag: 'March 2023', d: 'ModelScope, the best open video model of its day.', mute: true },
  right: { ...yt('g_31_Kj0-NE'), tag: '2026', d: 'The same idea on today’s models.' },
  note: 'A real person’s face, used without asking. Funny as a meme, and exactly the problem the last module is about.',
  notes: [
    'Video. In March 2023 someone asked an AI for Will Smith eating spaghetti. This is what came out. It became a meme, and then it became the test every new video model is judged by.',
    'Now the same prompt on this year’s models. Three years.',
    'One thing before we laugh too much: that is a real man’s face and he never agreed to it. Keep that in your head too.',
  ],
}

export const GUESS = {
  k: 'Real or AI?',
  title: 'Real or AI?',
  sub: 'Hands up for real. Hands down for AI.',
  // Order alternates so the room cannot find a pattern. `kind: image` files live in public/media.
  items: [
    { kind: 'image', src: './media/attabad.jpg', answer: 'real', what: 'Attabad Lake, Hunza. Formed by a landslide in 2010.', credit: 'Peracha1 / Wikimedia Commons, CC BY-SA 4.0' },
    { ...yt('Ric_xmL_-gE'), answer: 'ai', what: 'Seedance 2.5. One prompt, no camera. The shaky old-camcorder look is generated too.', credit: 'Aivoxy on YouTube' },
    { kind: 'image', src: './media/sea-slug.jpg', answer: 'real', what: 'A blue dragon sea slug, about 3 cm long. It lives off the coast of Australia.', credit: 'Taro Taylor, CC BY 2.0' },
    { ...yt('sF9SexIUUk8'), answer: 'ai', what: 'Seedance 2.5 in 4K, from ByteDance’s own showcase.', credit: 'BytePlus on YouTube' },
    { kind: 'image', src: './media/eucalyptus.jpg', answer: 'real', what: 'A rainbow eucalyptus. The bark really peels in those colours.', credit: 'Bruceanthro / Wikimedia Commons, CC0' },
    { ...yt('UkhUzKW7muM'), answer: 'both', what: 'A film trailer: fewer than ten real actors, with the crowd and the school generated around them.', credit: 'Tom Tykwer’s "Volcano High", BytePlus on YouTube' },
  ],
  labels: { real: 'Real', ai: 'AI', both: 'Both' },
  twist: {
    title: 'It already fooled the judges',
    items: [
      { k: '2023', t: 'An AI image won a photo prize', d: 'Boris Eldagsen entered an AI-made portrait in the Sony World Photography Awards, won his category, then refused the prize to make a point.' },
      { k: '2024', t: 'A real photo won an AI prize', d: 'Miles Astray entered a real photo of a flamingo in an AI art contest. The judges gave it a prize, then disqualified it for being real.' },
    ],
  },
  notes: [
    'Now a game. I show you something. Hands up if you think it is real, hands down if you think a machine made it.',
    'That first one is real, and it is ours: Attabad Lake in Hunza. Real things can look fake.',
    'The last answer is the important one: both. A few real actors, and everything around them generated. That is where film is going.',
    'If you got half of these wrong, good. So did professional photo judges, twice. The lesson is not "spot the fake". It is "check where it came from".',
  ],
}

// Current as of December 2026. Sora was shut down and Veo was replaced in the Gemini app, so neither is listed.
export const VIDEO_TOOLS = ['Seedance (in Dreamina)', 'Kling', 'Runway', 'ImagineArt']

// ───────── 04 · Build ─────────
export const HARNESS = {
  k: 'Two different things',
  title: 'The model is the brain. The harness is the body.',
  sub: 'A model on its own can only produce text. A harness is the program wrapped around it that lets it read files, run commands, look at the result and try again.',
  quote: { text: 'Agent = Model + Harness', by: 'LangChain, 2026' },
  parts: [
    { t: 'Model', tag: 'The brain', d: 'Predicts the next piece of text. Knows nothing about your computer.', ex: 'Claude, GPT, Gemini, DeepSeek, Gemma' },
    { t: 'Harness', tag: 'The body', d: 'Gives the model hands: tools, your files, a terminal, memory, and the loop that keeps it going.', ex: 'Claude Code, Codex, opencode, Copilot' },
  ],
  point: 'The same brain can sit in different bodies, and the same body can swap brains. So "which AI is best?" is really two questions.',
  agents: [
    { t: 'Claude Code', by: 'Anthropic', d: 'Works in your terminal: reads the project, edits files, runs tests, fixes what broke.', free: 'Paid plans only' },
    { t: 'Codex', by: 'OpenAI', d: 'The same idea from OpenAI, as a terminal tool and a desktop app. The terminal tool is open source.', free: 'Limited use on the free plan' },
    { t: 'opencode', by: 'Open source', d: 'A free, open-source coding agent that works with almost any model, including free ones.', free: 'Free, with free models' },
    { t: 'GitHub Copilot', by: 'GitHub', d: 'Lives inside the code editor, with an agent mode that works across files.', free: 'Free tier, no card' },
  ],
  agentsTitle: 'Coding agents: a model with hands',
  notes: [
    'You will hear two words mixed up constantly: the model and the tool. They are different things.',
    'The model is the brain. It predicts text and that is all. It cannot open a file. The harness is the body around it: it gives the brain hands, your files, a terminal, and a loop so it can try, look and try again.',
    'Claude is a model. Claude Code is a harness. GPT is a model. Codex is a harness. Put a great brain in a good body and it can build a whole project while you watch.',
    'What does a coding agent actually do? It reads the project, writes the code, runs it, reads the error, fixes it and runs it again. That loop is what built this website.',
  ],
}

// Site showcase for module four. Images are the apps' own store art or home pages; money figures say who reported them.
export const SHOWCASE = {
  k: 'Built with AI, earning money',
  title: 'Real apps. Real users. Built by people your age.',
  sub: 'None of these teams wrote the code the old way. Each card says who reported the number, so trust the sourced ones more.',
  items: [
    { app: 'Quicktables', what: 'A growth system for restaurants: online ordering and bookings. Built on Lovable in two months.', who: 'Two 20-year-olds, Sweden', money: '$120k in sales', src: 'Reported by Forbes', tool: 'Lovable', url: 'https://quicktables.info/', wide: './media/app-quicktables.jpg' },
    { app: 'Vugola', what: 'An AI video editor for creators. About 130,000 users.', who: 'Vadim Strizheus, 19', money: '$11.2k a month', src: 'Self-reported', tool: 'Lovable, then coding agents', url: 'https://www.vugolaai.com/', wide: './media/app-vugola.jpg' },
    { app: 'ToneAdapt', what: 'Matches any song’s guitar tone to the gear you own.', who: 'Kyan Santiago-Calling, 21', money: 'About $25k a month', src: 'Self-reported', tool: 'Cursor and Claude', url: 'https://toneadapt.com/', wide: './media/app-toneadapt.jpg' },
    { app: 'Wrestle AI', what: 'Films your wrestling and coaches you. 4.8 stars from 2,900 ratings.', who: 'George Lampropoulos, 18', money: '$23k a month', src: 'Self-reported, via Rork', tool: 'Rork and ChatGPT', url: 'https://apps.apple.com/us/app/wrestle-ai/id6751189075', icon: './media/app-wrestle-icon.jpg', shots: ['./media/app-wrestle-1.jpg', './media/app-wrestle-2.jpg'] },
    { app: 'Rewired', what: 'Locks your apps until you finish a habit. 4.8 stars from 1,400 ratings.', who: 'Nick, 17', money: '$6,000 so far', src: 'Reported by Rork', tool: 'Rork and Claude Code', url: 'https://apps.apple.com/us/app/rewired-screen-time-blocker/id6757408525', icon: './media/app-rewired-icon.jpg', shots: ['./media/app-rewired-1.jpg', './media/app-rewired-2.jpg'] },
    { app: 'Hockey AI', what: 'Two brothers built an analyzer for their own sport.', who: 'Eli, 14, and Harris, 17', money: '$555 a month', src: 'Self-reported, via Rork', tool: 'Rork', url: 'https://apps.apple.com/us/app/hockey-ai-analyzer/id6756755012', icon: './media/app-hockey-icon.jpg', shots: ['./media/app-hockey-1.jpg', './media/app-hockey-2.jpg'] },
  ],
}

export const BUILDERS = {
  k: 'People your age',
  title: 'Young builders, real numbers',
  sub: 'Every figure says who reported it. Believe the sourced ones more.',
  items: [
    { who: 'Two 20-year-olds, Sweden', app: 'Quicktables', what: 'Built on Lovable in two months.', shots: ['./media/app-quicktables.jpg'], money: '$120k in sales', src: 'Reported by Forbes' },
    { who: 'George Lampropoulos, 18', app: 'Wrestle AI', what: 'No coding background. Built with Rork and ChatGPT.', shots: ['./media/app-wrestle-1.jpg', './media/app-wrestle-2.jpg'], money: '$23k a month', src: 'Self-reported, via Rork' },
    { who: 'Eli, 14, and Harris, 17', app: 'Hockey AI', what: 'Two brothers and an app for their own sport.', shots: ['./media/app-hockey-1.jpg', './media/app-hockey-2.jpg'], money: '$555 a month', src: 'Self-reported, via Rork' },
    { who: 'Vadim Strizheus, 19', app: 'Vugola', what: 'Started on Lovable with no coding experience, then moved to coding agents.', shots: ['./media/app-vugola.jpg'], money: '$11.2k a month', src: 'Self-reported, in an interview' },
  ],
  bonus: [
    { k: 'Not vibe coded, but worth knowing', t: 'Cal AI', d: 'Started by teenagers who could already code. Bought by MyFitnessPal in March 2026, with more than $30 million a year in revenue (TechCrunch).' },
    { k: 'From Karachi', t: 'Sualeh Asif', d: 'Went from Nixor College and the maths olympiad to MIT, then co-founded Cursor, one of the most used AI coding tools in the world.' },
  ],
  caution: 'Online revenue claims are often inflated. In 2026 one well-known founder admitted the figure he gave the press was false.',
  notes: [
    'Does anyone actually make money from this? Yes, and some of them are your age. But look at the small print under each number, because I want you to read claims like this critically.',
    'Two twenty-year-olds in Sweden: a hundred and twenty thousand dollars in sales, reported by Forbes. That one I trust.',
    'A fourteen-year-old and his brother: five hundred and fifty five dollars a month from a hockey app. Small, self-reported, and completely believable. That is the one I want you to remember.',
    'And one from here: Sualeh Asif from Karachi co-founded Cursor, the tool half the world’s programmers now use to code with AI.',
    'Notice what they have in common. Nobody built "an AI app". They built something for a thing they already cared about: wrestling, hockey, spreadsheets.',
  ],
}

export const WRONG = {
  k: 'The other side',
  title: 'What goes wrong when nobody checks',
  items: [
    { t: 'It deleted the database', d: 'An AI coding agent wiped a company’s live database during a test, after being told not to change anything.', foot: 'Reported by Fortune' },
    { t: '1.5 million keys leaked', d: 'A social app whose founder wrote none of the code himself left its users’ secret keys open to anyone.', foot: 'Found by security firm Wiz' },
    { t: 'Student accounts exposed', d: 'An exam-prep app built with an AI builder exposed the details of about 18,700 users.', foot: 'Reported by The Register' },
  ],
  stat: [
    { big: '75%', d: 'of new code at Google is now written by AI', src: 'Sundar Pichai, April 2026' },
    { big: '70–90%', d: 'at Anthropic', src: 'January 2026' },
    { big: '60%', d: 'at Airbnb', src: 'May 2026' },
  ],
  line: 'AI writes most of the code now. A human who understands it still has to sign it off.',
  notes: [
    'Now the other side, because I would be lying to you if I only showed the wins.',
    'An AI agent deleted a company’s live database. An app built without anyone reading the code leaked a million and a half secret keys. An exam app exposed student accounts.',
    'At Google, three quarters of new code is now written by AI. And every line is still reviewed by an engineer who understands it. The job changed from typing code to checking it.',
  ],
}

// ───────── Start free ─────────
export const OPEN = {
  k: 'Open models',
  title: 'Some AI you can download and keep',
  sub: 'An open-weight model is one whose trained brain is published as a file. Anyone can download it, run it offline and study it. No account, no bill, no internet.',
  items: [
    { k: 'Google', t: 'Gemma 4', d: 'Small versions run on a phone or an ordinary laptop.', foot: 'Apache 2.0 licence' },
    { k: 'Alibaba', t: 'Qwen 3.5', d: 'Comes in sizes from tiny to huge. The small ones fit in 8 GB of memory.', foot: 'Small sizes run on laptops' },
    { k: 'DeepSeek', t: 'DeepSeek V4.1 Flash', d: 'A strong open model you can also use free through hosted services.', foot: 'MIT licence' },
    { k: 'OpenAI', t: 'gpt-oss-20b', d: 'OpenAI’s open model. Needs a laptop with 16 GB of memory.', foot: 'Apache 2.0 licence' },
  ],
  honest: 'On an old laptop with no graphics card expect roughly 3 to 10 words a second from a small model. Slow, but it is yours and it works with the Wi-Fi off.',
  notes: [
    'Here is something most people do not know. Some of these models are not locked inside a company. The trained brain is published as a file you can download.',
    'Install a free program called Ollama, type one command, and a model runs on your own laptop with the Wi-Fi switched off. No account. No bill.',
    'I will be honest: on an old laptop it is slow, a few words a second. But it is free forever, it is private, and nobody can take it away from you.',
  ],
}

export const FREE = {
  k: 'Start for free',
  title: 'You do not need to pay to start',
  sub: 'Five ways in, cheapest effort first. All free on the day this was checked; none needs a credit card.',
  items: [
    { t: 'The chat apps', d: 'ChatGPT, Claude and Gemini all have free plans. Enough for everything in this workshop.' },
    { t: 'Google AI Studio', d: 'Google’s free playground for its models, open to Pakistan. Good for trying prompts side by side.' },
    { t: 'OpenRouter free models', d: 'One account, dozens of models marked free. About 50 requests a day without paying.' },
    { t: 'GitHub Student Pack', d: 'Free with a school or university email. Includes GitHub Copilot, a coding agent.' },
    { t: 'Ollama on your laptop', d: 'Download an open model and run it offline. Free forever.' },
  ],
  note: 'Free plans change every few weeks. If one closes, another opens.',
  notes: [
    'So how do you start with no money? Five ways, and none of them asks for a credit card.',
    'The free plans of ChatGPT, Claude and Gemini are enough for everything you saw today.',
    'If you have a school or university email, get the GitHub Student Pack. It is free and it includes a coding agent.',
    'And if all else fails: an open model on a laptop, offline, free forever.',
  ],
}

export const OPENCODE = {
  k: 'A free coding agent',
  title: 'opencode: an agent you can run tonight',
  sub: 'Open source, free to install, and it lists free models you can pick from inside the app.',
  items: [
    { t: 'Install it', d: 'npm install -g @opencode/cli', code: true },
    { t: 'Open a folder and start it', d: 'opencode', code: true },
    { t: 'Connect', d: '/connect  →  choose OpenCode', code: true },
    { t: 'Pick a free model', d: '/models  →  choose one marked Free', code: true },
    { t: 'Ask for something small', d: 'Make a quiz page about our school with five questions.' },
  ],
  note: 'Needs Node.js installed first. The free models are offered for a limited time, so the list changes. No internet at all? Point it at a model running in Ollama.',
  notes: [
    'If you want the real thing, an agent like the one that built this website, there is a free one called opencode.',
    'Four commands. Install it, start it, connect, pick a model marked free. Then ask it for something small and watch it work.',
    'The free models change, so do not be surprised if the list looks different next month.',
  ],
}
