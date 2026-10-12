# ElevenVibes AI Studio

A vibe-coded, ElevenLabs-style Text-to-Speech (TTS) studio featuring neural voice design, backchanneling (`|yeah|`, `|mhm|`), scripted vocal bursts (`<laugh>`, `<gasp>`, `<breath>`), real-time waveform visualizer, and dual-speaker screenplay dialogue.

---

## 1. Running this App Locally on Your Machine

### Prerequisites
- **Node.js**: v18.0.0 or later (v20+ recommended)
- **npm** or **bun** / **yarn** / **pnpm**
- **Gemini API Key** (from [Google AI Studio](https://aistudio.google.com/))

### Steps

1. **Clone or Download this repository**:
   ```bash
   git clone <your-repo-or-download-zip>
   cd elevenvibes-studio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY="your_actual_gemini_api_key_here"
   PORT=3000
   ```

4. **Start the Local Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at [http://localhost:3000](http://localhost:3000).

5. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

---

## 2. Running 100% Offline / Fully On-Device (No Cloud APIs)

If you want to run TTS models completely offline without calling external cloud APIs, here are the best open-source models that match the ElevenLabs vibe:

### Recommended Local Neural TTS Engines:

1. **Kokoro-82M (Best for lightweight speed & quality)**
   - ~82M parameters, runs on CPU or GPU.
   - Available via ONNX, WebAssembly, and Python (`pip install kokoro`).
   - Highly natural English pronunciation and low latency (<100ms).

2. **ChatTTS (Best for conversational backchanneling & laughter)**
   - Specifically trained for spontaneous conversational speech.
   - Supports `[laugh]`, `[sigh]`, pauses, and realistic human inflections.
   - Run locally via Python: `pip install ChatTTS` or via web UI (`ChatTTS-ui`).

3. **XTTS-v2 / Coqui TTS (Best for voice cloning)**
   - Clone any voice with a 6-second audio reference.
   - Multi-lingual support with cross-language voice cloning.
   - Local Python server: `pip install TTS` -> run `tts-server`.

4. **F5-TTS / E2-TTS (Modern Flow-Matching TTS)**
   - State-of-the-art non-autoregressive speech generation.
   - High fidelity emotional rendering and custom speed/pitch.

---

## 3. Connecting a Local Python TTS Server to This UI

You can point the Express backend in `server/tts.ts` to your local TTS inference server (e.g. running on `http://localhost:8000/v1/audio/speech` or a FastAPI endpoint) by forwarding the prompt text and streaming back the resulting `.wav` buffer!
