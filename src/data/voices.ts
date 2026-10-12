import { VoiceProfile, VoiceId } from "../types/tts";

export const VOICES: VoiceProfile[] = [
  {
    id: "Kore",
    name: "Kore",
    gender: "Female",
    vibe: "Warm & Engaging",
    description: "Versatile, organic, expressive cadence. Perfect for narrative storytelling, podcasts, and commercial voiceovers.",
    tags: ["Warm", "Natural", "Narrative", "Storyteller"],
    color: "#8b5cf6", // violet
    avatarBg: "from-violet-600 to-indigo-600",
    samplePhrase: "Welcome to ElevenVibes. Every sentence holds a heartbeat, rhythm, and distinct feeling.",
  },
  {
    id: "Puck",
    name: "Puck",
    gender: "Male",
    vibe: "Energetic & Witty",
    description: "Bright, dynamic, modern tone with youth and punch. Ideal for YouTube, game characters, tech reviews, and lively conversations.",
    tags: ["Energetic", "Youthful", "Punchy", "Witty"],
    color: "#06b6d4", // cyan
    avatarBg: "from-cyan-500 to-blue-600",
    samplePhrase: "Yo! Just checked the telemetry and this speech model is absolutely flying. What are we building today?",
  },
  {
    id: "Charon",
    name: "Charon",
    gender: "Male",
    vibe: "Deep & Authoritative",
    description: "Resonant, baritone, gravitas-filled timbre. Ideal for historical documentaries, dramatic voiceovers, and premium audiobooks.",
    tags: ["Deep", "Authoritative", "Resonant", "Documentary"],
    color: "#f59e0b", // amber
    avatarBg: "from-amber-600 to-orange-700",
    samplePhrase: "In the depths of silence, words carry the weight of worlds waiting to be spoken.",
  },
  {
    id: "Fenrir",
    name: "Fenrir",
    gender: "Male",
    vibe: "Gritty & Cinematic",
    description: "Intense, cinematic presence with textured rasp. Tailored for film trailers, dark fantasy, epic lore, and gaming dialogue.",
    tags: ["Cinematic", "Gritty", "Intense", "Trailer"],
    color: "#ef4444", // red
    avatarBg: "from-red-600 to-rose-800",
    samplePhrase: "When the eclipse falls upon the horizon, there will be no turning back. Steel your resolve.",
  },
  {
    id: "Zephyr",
    name: "Zephyr",
    gender: "Neutral",
    vibe: "Calm & Mindful",
    description: "Soft, tranquil, airy pacing with soothing resonance. Designed for mindfulness meditation, sleep stories, and ambient guides.",
    tags: ["Calm", "Soothing", "Meditation", "Tranquil"],
    color: "#10b981", // emerald
    avatarBg: "from-emerald-500 to-teal-700",
    samplePhrase: "Take a gentle breath in... and exhale slowly. Let the noise of the day dissolve into quiet stillness.",
  },
];

export const VIBE_STYLE_PRESETS = [
  {
    id: "expressive",
    label: "Expressive & Natural",
    desc: "Organic conversational delivery with natural pauses and subtle emotion",
    prompt: "Organic conversational delivery with realistic pauses, micro-expressions, and warm human emotion",
  },
  {
    id: "radio-dj",
    label: "Late-Night Radio DJ",
    desc: "Intimate close-mic warmth, velvety resonance, relaxed cadence",
    prompt: "Intimate late-night radio DJ speaking close to the microphone with relaxed warmth and velvety baritone presence",
  },
  {
    id: "trailer",
    label: "Movie Trailer",
    desc: "Deep, dramatic, heart-pounding tension with epic weight",
    prompt: "Epic Hollywood movie trailer narrator with deep, dramatic resonance and building cinematic tension",
  },
  {
    id: "meditation",
    label: "ASMR & Meditation",
    desc: "Soft whispery pacing, comforting gentle tone, tranquil cadence",
    prompt: "Soothing ASMR mindfulness guide speaking in a soft, gentle whisper with peaceful cadence",
  },
  {
    id: "tech-keynote",
    label: "Tech Keynote",
    desc: "Charismatic, visionary, crisp, inspiring confidence",
    prompt: "Charismatic Silicon Valley keynote presenter speaking with confident, forward-looking optimism",
  },
  {
    id: "podcast-banter",
    label: "Casual Podcast Banter",
    desc: "Spontaneous, authentic, chuckles, quick backchannels",
    prompt: "Spontaneous and candid podcast host laughing subtly, authentic cadence with friendly banter",
  },
  {
    id: "news-anchor",
    label: "Breaking News Anchor",
    desc: "Clear, crisp, urgent, objective journalistic delivery",
    prompt: "Crisp, authoritative breaking news anchor speaking clearly with professional journalistic urgency",
  },
];

export const VOCAL_BURSTS = [
  { tag: "<breath>", label: "Breath", desc: "Natural inhale / breath intake before a sentence", color: "text-sky-400 bg-sky-950/60 border-sky-800/60" },
  { tag: "<laugh>", label: "Laugh", desc: "Spontaneous light laugh / chuckle", color: "text-amber-400 bg-amber-950/60 border-amber-800/60" },
  { tag: "<gasp>", label: "Gasp", desc: "Sudden sharp intake of air / shock", color: "text-rose-400 bg-rose-950/60 border-rose-800/60" },
  { tag: "<sigh>", label: "Sigh", desc: "Weary or relieved exhale", color: "text-purple-400 bg-purple-950/60 border-purple-800/60" },
  { tag: "|yeah|", label: "Yeah (Backchannel)", desc: "Conversational affirmation", color: "text-emerald-400 bg-emerald-950/60 border-emerald-800/60" },
  { tag: "|mhm|", label: "Mhm (Backchannel)", desc: "Natural listening agreement sound", color: "text-teal-400 bg-teal-950/60 border-teal-800/60" },
  { tag: "[pause 0.5s]", label: "Short Pause", desc: "Half-second dramatic pause", color: "text-zinc-300 bg-zinc-800 border-zinc-700" },
  { tag: "[pause 1.0s]", label: "Long Pause", desc: "One second dramatic silence", color: "text-zinc-300 bg-zinc-800 border-zinc-700" },
];

export const SAMPLE_SCRIPTS = [
  {
    title: "Cyberpunk Lore Monologue",
    voice: "Fenrir" as VoiceId,
    vibe: "Movie Trailer",
    style: "Deep, gritty, brooding cyberpunk detective with rain in the background",
    text: "<breath> The neon never sleeps in sector nine. <sigh> You think the code was written by humans? |yeah| Look closer. Underneath the chrome and fiber optics, something else is waking up.",
  },
  {
    title: "Late Night Lo-Fi Radio",
    voice: "Kore" as VoiceId,
    vibe: "Late-Night Radio DJ",
    style: "Close-mic intimate radio host with soft warmth and soothing smile",
    text: "It is 2:14 in the morning. <breath> If you're still awake, driving through empty avenues or staring at the ceiling, this next track is for you. <laugh> Lean back, breathe deep, and let the night take over.",
  },
  {
    title: "Tech Startup Keynote",
    voice: "Puck" as VoiceId,
    vibe: "Tech Keynote",
    style: "Enthusiastic, charismatic founder presenting a game-changing breakthrough",
    text: "What if sound wasn't just synthesized, but truly felt? Today, we are releasing the next frontier in audio models. |yeah| Real vocal inflection, human breath, and spontaneous cadence. Let's hear it in action.",
  },
  {
    title: "Mindful Sleep Guide",
    voice: "Zephyr" as VoiceId,
    vibe: "ASMR & Meditation",
    style: "Ultra soft, soothing meditation guide with calming cadence",
    text: "Notice the weight of your shoulders dropping. <breath> Let every tight thought soften. [pause 1.0s] You are safe here. Allow your mind to drift like autumn leaves on a quiet stream.",
  },
  {
    title: "Historical Documentary",
    voice: "Charon" as VoiceId,
    vibe: "Movie Trailer",
    style: "Resonant, baritone historian narrating an ancient discovery",
    text: "Beneath three thousand years of desert sand lay a citadel untamed by time. <gasp> What the expedition uncovered would rewrite the origin of mathematics forever.",
  },
];

export const SAMPLE_SCREENPLAYS = [
  {
    title: "The AI Discovery Podcast",
    speaker1: { name: "Alex", voice: "Puck" as VoiceId, style: "Enthusiastic tech host" },
    speaker2: { name: "Sam", voice: "Kore" as VoiceId, style: "Curious, thoughtful co-host" },
    lines: [
      { id: "1", speaker: "Alex", text: "Welcome back everyone! <breath> Today we are diving into generative speech models.", style: "Enthusiastic podcast host" },
      { id: "2", speaker: "Sam", text: "That's right, |yeah| it has been a wild week for neural audio.", style: "Curious, articulate co-host" },
      { id: "3", speaker: "Alex", text: "Did you hear the new vocal burst benchmarks? <laugh> It's almost uncanny.", style: "Excited" },
      { id: "4", speaker: "Sam", text: "|mhm| The way it handles natural breathing and sighs makes all the difference.", style: "Reflective and impressed" },
    ],
  },
  {
    title: "Deep Space Transmission",
    speaker1: { name: "Commander Hayes", voice: "Fenrir" as VoiceId, style: "Grizzled spaceship captain" },
    speaker2: { name: "Officer Lin", voice: "Zephyr" as VoiceId, style: "Calm ship navigator" },
    lines: [
      { id: "1", speaker: "Commander Hayes", text: "Lin, report. What is causing the harmonic vibration on the hull?", style: "Stern and alert" },
      { id: "2", speaker: "Officer Lin", text: "<breath> Long-range sensors are picking up an acoustic pulse from the nebula, Commander.", style: "Calm, precise" },
      { id: "3", speaker: "Commander Hayes", text: "An acoustic pulse? In a vacuum? <gasp> That shouldn't be physically possible.", style: "Disbelief" },
      { id: "4", speaker: "Officer Lin", text: "|yeah| Yet the waveform is repeating. Exactly every seven seconds.", style: "Chilled and observant" },
    ],
  },
];
