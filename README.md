<div align="center">

# UNLIVED

### An archive of unlived lives

*What if every choice you didn't make kept living without you?*

![three.js r147](https://img.shields.io/badge/three.js-r147-black?logo=threedotjs)
![No build step](https://img.shields.io/badge/build-none-2fbf71)
![Vanilla JS](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=black)
![Voice by Fish Audio](https://img.shields.io/badge/voice-Fish%20Audio-7fb2ff)

</div>

---

## Contents

- [Overview](#overview)
- [Problem statement](#problem-statement)
- [Features](#features)
- [Controls](#controls)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Tech stack](#tech-stack)
- [Accessibility and browser support](#accessibility-and-browser-support)
- [Credits](#credits)

## Overview

**UNLIVED** is an interactive 3D story built for the Anastasia hackathon. You walk one man's life from age 17 to 63 and make seven decisions along the way. The answers you don't pick are kept: each one splits off as a glowing timeline of its own and keeps growing into a life he never lived.

When the walk ends he sits on a throne at the edge of an endless dark, and a tree of all **288 possible lives** grows out of it. His own road is traced in gold; every other branch is a life you can open and read, down to its ending.

## Problem statement

> **Alternate Reality.** What if one fundamental thing about our world had been different? What if humans could remember the future? What if the internet had never existed? What if money disappeared tomorrow? What if Earth had two moons?
>
> Choose a hypothetical scenario and build a website that allows visitors to experience, explore or understand that alternate reality.

UNLIVED's answer: a world where the roads not taken don't disappear.

## Features

### The walk

- **A walkable 3D timeline** with bloom, fog, particles and a rigged human figure walking the road.
- **Seven life decisions** at ages 17, 19, 24, 28, 35, 47 and 63: art or medicine, a friend's 2 a.m. call, leaving or staying, love, a risky idea, a mother's illness, an old friend's message.
- **Nine consequences** that only appear on some roads. The friend you took the night train for, for example, comes back decades later with a request.
- **First- or third-person camera**, switchable at any time while walking.

### The throne and the tree

- **A cinematic finale.** He sits, the dais turns him to face the dark, and the tree of every possible life grows from his throne.
- **A written ending for every life,** including the ones you didn't live. The same choices always tell the same story.
- **Your life, summed up.** The narration of the life you lived is shown centred in a translucent glass panel that fades in and out with the text.
- **Observer mode.** Pan, zoom and orbit around the tree, open any branch's story, or jump back to the life he lived. The controls and legend stay folded behind a **☰** menu button until needed.

### Nexus of Lives

[`tree.html`](tree.html) is a flat, readable chart of every question and every answer in the story.

- One glowing spine with a node for each decision and consequence, in order of age. Click a node to fork it into its answers and click again to fold it; **Expand all** and **Collapse all** do the whole chart at once.
- Hover any node or answer for the full text: what each road found, what it cost, and the future it opens.
- Consequences are labelled with the choices that unlock them, and the final node lists the four endings with the choices that lead to each.
- The road of your last completed life is marked in gold.
- A looping background video that crossfades into its own first frame at the end of every loop.
- In the game it opens over the throne scene, which keeps running and playing music behind it. **Back to the game** or `Esc` closes it, whether the game runs on a server or straight from the file.

### Saved progress

The run in progress and the latest completed run are saved separately in `localStorage`. **Return to your throne** and **Open the Nexus of Lives** appear on the title screen once a run has been completed. Starting a new walk clears the old in-progress choices but keeps the completed run until a new one reaches the throne.

### Narration

An optional narrator voice through the [Fish Audio](https://fish.audio) text-to-speech API, streamed so it starts speaking within about a second while the text is typed out in step with it. If the voice is off, fails or takes longer than 7 seconds, the narration appears as text and the story carries on. A separate music track plays while the tree grows.

## Controls

**While walking**

| Input | Action |
|---|---|
| `1` `2` `3` | Choose an answer |
| Hover an answer | Light up the road it leads to |
| Hold `Space` / **Skip walk** | Walk faster |
| Scroll, or `V` | Switch between first and third person |
| Right-drag | Orbit the camera |

**Observer mode**

| Input | Action |
|---|---|
| Drag / arrow keys | Pan |
| Scroll / pinch, `+` `-` | Zoom |
| Click a branch | Open that life |
| Arrow keys (with a life open) | Go deeper, back up, or to a sibling branch |
| **☰** | Show or hide the controls and legend |
| `Esc` | Back to the tree, fold the controls away, or close the Nexus of Lives |
| `Home` | Back to the throne view |

## Getting started

### Requirements

- A recent browser with WebGL and hardware acceleration
- An internet connection (three.js and the fonts load from CDNs)
- [Node.js](https://nodejs.org) 18 or newer, only for the narrator voice

### Quick start, without the voice

Everything except the voice works from any static server, or by opening `index.html` directly from disk:

```bash
python -m http.server 8765
```

Then open <http://localhost:8765>.

### Full setup, with the voice

1. Create a `.env` (or `env`) file in the project root. See [Configuration](#configuration).

   ```env
   FISH_AUDIO_API_KEY=your_fish_audio_api_key
   FISH_AUDIO_MODEL_ID=your_voice_model_id
   ```

2. Start the local server. It has no dependencies, so there is nothing to install.

   ```bash
   node server.mjs
   ```

3. Open <http://localhost:3000> and turn on **Voice** in the top-right corner.

## Configuration

| Variable | Required | Description |
|---|---|---|
| `FISH_AUDIO_API_KEY` | Yes | Your Fish Audio API key |
| `FISH_AUDIO_MODEL_ID` | Yes | The voice model ID, the `<id>` in `fish.audio/m/<id>`. `FISH_AUDIO_VOICE_ID` is accepted too |
| `FISH_AUDIO_TTS_MODEL` | No | The TTS engine. Defaults to `s2-pro` |
| `PORT` | No | Port for `server.mjs`. Defaults to `3000` |

`.env` and `env` are listed in `.gitignore`. Never commit your API key.

## Deployment

The project is ready for [Vercel](https://vercel.com): the static files are served as they are and [`api/tts.js`](api/tts.js) runs as a serverless function. Add `FISH_AUDIO_API_KEY` and `FISH_AUDIO_MODEL_ID` as environment variables in the project settings.

## Project structure

```
.
├── index.html        The game: UI, story data (LIFE, SIDE_EVENTS), three.js scene and all logic
├── tree.html         Nexus of Lives: the chart of every decision
├── timelines.js      Story text for every branch: echoes, futures and endings
├── bg.mp4            Background video for the Nexus of Lives
├── eric_model.js     Rigged character (FBX and textures) packed as base64, so it loads from file:// too
├── audio/
│   └── tree-growth.mp3   Music for the tree-growth scene
├── api/
│   └── tts.js        Serverless endpoint that streams text to Fish Audio and returns MP3
└── server.mjs        Local dev server: static files plus /api/tts
```

## How it works

- **No build step.** Every page is plain HTML, CSS and JavaScript. three.js r147 and its add-ons load as classic scripts from jsDelivr.
- **Story data.** The decisions and consequences (`LIFE` and `SIDE_EVENTS`) live in `index.html`. [`timelines.js`](timelines.js) adds the text that every unlived branch needs (short names, echoes, futures and the rules for each ending) without changing the questions themselves.
- **Endings** are composed from the choices on each road, so they are deterministic: 3 × 2 × 2 × 3 × 2 × 2 × 2 = 288 lives, each closing on one of four final headlines.
- **The chart inside the game.** `tree.html` opens in a frame above the running scene. The completed run is passed in the frame's address (`#run=…`), which also works from `file://`, where the frame can't read the game's storage. Back closes the frame with a direct call on the same origin, or with `postMessage` across origins.
- **Voice.** The browser points an `<audio>` element at `/api/tts`, which forwards Fish Audio's MP3 stream chunk by chunk and stops generating as soon as the listener goes away.

> **Editing the story:** `tree.html` keeps its own copy of `LIFE` and `SIDE_EVENTS`. If you change a question or an answer in `index.html`, make the same change in `tree.html`.

## Tech stack

- [three.js](https://threejs.org) r147: WebGL rendering, `UnrealBloomPass`, `CSS2DRenderer`, `FBXLoader`
- Plain HTML, CSS and JavaScript, with no framework and no build step
- [Fish Audio](https://fish.audio) for streamed text-to-speech
- Node.js built-in modules for the local server
- [Vercel](https://vercel.com) for hosting and the serverless voice endpoint

## Accessibility and browser support

- Works in recent versions of Chrome, Edge, Firefox and Safari with WebGL and hardware acceleration enabled. Sound on is recommended.
- Respects `prefers-reduced-motion`: camera moves and the finale are shortened, and the Nexus of Lives background video stays still.
- Choices, observer mode and the chart can all be used from the keyboard. The chart's nodes are buttons with expanded and collapsed states for screen readers.

## Credits

- Character model: **Eric** (rigged) from [RenderPeople](https://renderpeople.com), used under its licence. The model data in this repository remains under RenderPeople's terms.
- Built for the Anastasia hackathon.

---

<div align="center">

*Every ending is fiction from the archive, never a prediction.*

</div>
