# UNLIVED: an archive of unlived lives

> *What if every choice you didn't make kept living without you?*\

> **Problem Statement**: **Alternate Reality**\
What if one fundamental thing about our world had been different?
What if humans could remember the future? What if the internet had never existed? What if money disappeared tomorrow? What if Earth had two moons?
Choose a hypothetical scenario and build a website that allows visitors to experience, explore or understand that alternate reality.


**UNLIVED** is an interactive 3D story made for the Anastasia hackathon. You walk one man's life from the seven ages and make seven big decisions on the way. Every answer you skip doesn't go away. It branches off as a glowing timeline of its own and keeps growing into a life he never lived.

When the walk ends you sit in the observer's chair and look at the whole tree: one gold road (the life he lived) and every blue branch (the lives he could have lived). Click any branch to read the life it leads to.

---

## Features

- **A walkable 3D timeline** built with three.js, with bloom post-processing, fog, particles and a rigged human figure walking the road.
- **Seven main decisions, ages 17 to 63.** Art school or medicine, a friend's 2 a.m. call, leaving or staying, success and what it costs, a last duty, an open door.
- **Side events that depend on earlier choices.** For example, the friend you took the night train for comes back decades later with a request.
- **Endings put together from your choices.** The same choices always tell the same life, and every possible life gets its own written ending, including the ones you didn't live.
- **Observer mode.** Pan, zoom and orbit around the full tree of timelines, open any branch's story, or jump back to the life he lived. The observer controls and the legend stay folded behind a small **☰** menu button until you open it.
- **Route chart** ([`tree.html`](tree.html)): a flat, readable map of every question and every possible answer. In the game it opens over the throne scene, which keeps running and playing music behind it, and **Back to the game** (or `Esc`) closes it, whether the game is served by a dev server or opened straight from the file. Your road is marked in gold.
- **Your last finished life is kept.** The run you are walking and the latest completed run are saved separately. **Return to your throne** and **Open the route chart** appear on the title screen only once a run has been completed, and both show that latest completed run, side-event answers included. Starting a new walk clears the old in-progress choices but keeps the completed run until a new one reaches the throne.
- **Narrator voice (optional)** spoken through the [Fish Audio](https://fish.audio) TTS API, plus a music track for the tree-growth scene.
- **First- or third-person camera** while walking.

## Controls

| While walking | |
|---|---|
| `1` `2` `3` | Choose an answer |
| Hover an answer | Light up the road it leads to |
| Hold `Space` / **Skip walk** | Walk faster |
| Scroll up / down, or `V` | Switch between first and third person |
| Right-drag | Orbit the camera |

| Observer mode | |
|---|---|
| Drag | Pan |
| Scroll / pinch, `+` `-` | Zoom |
| Click a branch | Open that life |
| **☰** menu button | Show or hide the observer controls and legend |
| Arrow keys | Move through branches (deeper, back up, siblings) |
| `Esc` | Back to the tree (or fold the controls away) |
| `Home` | Back to the observer chair |

## Running locally
The voice goes through a small serverless function, [`api/tts.js`](api/tts.js), which calls Fish Audio. A tiny Node server ([`server.mjs`](server.mjs), no dependencies) serves the site and that endpoint locally.

1. Create a `.env` (or `env`) file in the project root:

   ```env
   FISH_AUDIO_API_KEY=your_fish_audio_api_key
   FISH_AUDIO_VOICE_ID=your_voice_model_id
   ```

2. Start the server (Node 18 or newer):

   ```bash
   node server.mjs
   ```

3. Open <http://localhost:3000> and turn on **Voice** in the top-right corner.

The voice is streamed: it starts speaking within about a second, while Fish Audio is still generating the rest of the line, and the narration is typed out in step with it. If the voice is off, slow (more than 7 seconds) or fails, the narration shows as text and the game carries on.

### Deploying

The project is set up for [Vercel](https://vercel.com): static files are served as they are and `api/tts.js` runs as a serverless function. Add `FISH_AUDIO_API_KEY` and `FISH_AUDIO_VOICE_ID` as environment variables in the project settings.

## Project structure

```
index.html          The game: UI, story data (LIFE), three.js scene and all logic
timelines.js        Story text for every branch: echoes, futures and endings
tree.html           Route chart of every decision
api/tts.js          Serverless endpoint that proxies text to Fish Audio TTS
server.mjs          Local dev server (static files + /api/tts)
eric_model.js       Rigged character (FBX + textures) packed as base64 so it also loads from file://
audio/              Music for the tree-growth scene
tex/                Character textures
*.fbx, *.c4d        Source character model files (RenderPeople)
```

## Tech stack

- [three.js](https://threejs.org) r147: WebGL rendering, `UnrealBloomPass`, `CSS2DRenderer`, `FBXLoader`
- Plain HTML, CSS and JavaScript with no build step and no framework
- [Fish Audio](https://fish.audio) for text-to-speech
- Node.js (built-in modules only) for the local server

## Browser support

Needs WebGL. Use a recent Chrome, Edge, Firefox or Safari with hardware acceleration turned on. Sound on is recommended.

## Credits

- Character model: **Eric** (rigged) from [RenderPeople](https://renderpeople.com), used under its licence. The model files in this repo stay under RenderPeople's terms.
- Built for the Anestasia hackathon.

---

*Every ending is fiction from the archive, never a prediction.*
