<div align="center">

# UNLIVED

### An archive of unlived lives

*What if every choice you didn't make kept living without you?*

**Built by ISHIR BHATTACHARYA · RISHI MAHANA · DEBARGHYA BHATTACHARYYA**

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
- [Developers](#developers)
- [Credits](#credits)

## Overview

**UNLIVED** is an interactive 3D story built for the Anastasia hackathon. You walk one man's life from age 17 to 63 and make seven decisions along the way. The answers you don't pick are kept: each one splits off as a glowing timeline of its own and keeps growing into a life he never lived.

The live site is available at <https://unlived-chi.vercel.app/>.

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
- **A cinematic third-person camera** that you can orbit around him with a right-drag.

### The throne and the tree

- **A cinematic finale.** He sits, the dais turns him to face the dark, and the tree of every possible life grows from his throne.
- **A written ending for every life,** including the ones you didn't live. The same choices always tell the same story.
- **Your life, summed up.** The narration of the life you lived is shown centred in a translucent glass panel that fades in and out with the text.
- **Observer mode.** Pan, zoom and orbit around the tree, open any branch's story, or jump back to the life he lived. The controls and legend stay folded behind a **☰** menu button until needed.

### Nexus of Lives

[`tree.html`](tree.html) is a flat, readable chart of every question and every answer in the story.

- One pulsing blue-violet spine over a starfield, with a node for each decision and consequence, in order of age. Click a node to fork it into its answers and click again to fold it; **Expand all** and **Collapse all** do the whole chart at once.
- Hover any node or answer for the full text: what each road found, what it cost, and the future it opens.
- Consequences are labelled with the choices that unlock them, and the final node lists the four endings with the choices that lead to each.
- The road of your last completed life is marked in gold.
- In the game it opens over the throne scene, which keeps running and playing music behind it. **Back to the game** or `Esc` closes it, whether the game runs on a server or straight from the file.

### Saved progress

The run in progress and the latest completed run are saved separately in `localStorage`. **Return to your throne** and **Open the Nexus of Lives** appear on the title screen once a run has been completed. Starting a new walk clears the old in-progress choices but keeps the completed run until a new one reaches the throne.

### Narration

An optional narrator voice through the [Fish Audio](https://fish.audio) text-to-speech API, streamed so it starts speaking within about a second while the text is typed out in step with it. If the voice is off, fails or takes longer than 7 seconds, the narration appears as text and the story carries on. A separate music track plays while the tree grows.

On iPhone and iPad, Safari only plays sound that was started by a tap. The music and the narrator are unlocked when you tap **Step onto your timeline**, **Return to your throne** or **Voice on**, so they can play later in the story. The sound effects also wake up again after iOS pauses them, for example after a phone call.

### Phones, tablets and desktops

- On phones the HUD stacks into two rows, and the observer controls fold into one **☰** button at the bottom of the screen.
- On short screens, such as a phone held sideways, the question panel becomes compact and shows the answers side by side, so all of them fit without scrolling.
- Panels are sized to the visible screen height (`dvh`), so they never slip under the browser toolbar in mobile Safari.
- Buttons respond straight away to taps, without the double-tap zoom delay.
- In observer mode, drag with one finger to pan and pinch to zoom.
- The 3D view stays sharp when the window moves to a monitor with a different pixel density.

## Controls

**While walking**

| Input | Action |
|---|---|
| `1` `2` `3` | Choose an answer |
| Hover an answer | Light up the road it leads to |
| Hold `Space` / **Skip walk** | Walk faster |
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

**On touch screens**

| Input | Action |
|---|---|
| Tap an answer or a glowing orb | Choose it |
| **Skip walk ››** | Walk faster |
| One-finger drag | Pan the tree |
| Pinch | Zoom the tree |
| Tap a branch or a light | Open that life |

Orbiting the camera needs a right-drag, so it is only available with a mouse.

## Getting started

### Requirements

- A recent browser with WebGL and hardware acceleration
- An internet connection (three.js and the fonts load from CDNs)
- [Node.js](https://nodejs.org) 20.19 or newer (22.7 or newer on the 22 line), only for the narrator voice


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

To try it on a phone, open `http://<your-computer's-IP>:3000` on a device on the same Wi-Fi. The server never serves private files: it sends only the page's own file types, and the `env` / `.env` file with your API key, and any dotfile or dot-folder such as `.git` or `.claude`, answer *404 Not found*. It reads the key from disk only when it starts.

### Tests

```bash
node --test
```

They check that every one of the 288 lives gets a headline and a complete ending, that the local server never serves private files, and that the voice refuses calls from other websites.

## Configuration

| Variable | Required | Description |
|---|---|---|
| `FISH_AUDIO_API_KEY` | Yes | Your Fish Audio API key |
| `FISH_AUDIO_MODEL_ID` | Yes | The voice model ID, the `<id>` in `fish.audio/m/<id>`. `FISH_AUDIO_VOICE_ID` is accepted too |
| `FISH_AUDIO_TTS_MODEL` | No | The TTS engine. Defaults to `s2-pro` |
| `PORT` | No | Port for `server.mjs`. Defaults to `3000` |

`.env` and `env` are listed in `.gitignore` and `.vercelignore`. Never commit your API key.

## Deployment

The project is ready for [Vercel](https://vercel.com): the static files are served as they are and [`api/tts.js`](api/tts.js) runs as a serverless function.

1. In the Vercel dashboard, open **Project → Settings → Environment Variables**.
2. Add `FISH_AUDIO_API_KEY` and `FISH_AUDIO_MODEL_ID` (or `FISH_AUDIO_VOICE_ID`).
3. Redeploy so the new variables take effect.
4. Every voice line is billed to your Fish Audio account, and the site is public. Set a spending limit in your Fish Audio account, and add a rate limit for `/api/tts` under **Project → Firewall**. The endpoint refuses calls from other websites, but a script can still call it.

On Vercel the voice reads its key only from these variables, never from a file. [`.vercelignore`](.vercelignore) keeps `env`, `.env` and `.claude` out of every upload, so the key can never end up as a public file on the site. It also keeps out `server.mjs`: Vercel would otherwise run that local dev server as the whole site, where it can't find the pages and answers every one with *Not found*.

## Project structure

```
.
├── index.html        The game: UI, three.js scene and all logic
├── tree.html         Nexus of Lives: the chart of every decision
├── story.js          Story data shared by both pages: the decisions (LIFE) and consequences (SIDE_EVENTS)
├── timelines.js      Story text for every branch: echoes, futures and endings
├── eric_model.js     Rigged character (FBX and textures) packed as base64, so it loads from file:// too
├── audio/
│   └── tree-growth.mp3   Music for the tree-growth scene
├── video/
│   └── nexus-loop.mp4    Looping lightning background for the Nexus of Lives
├── api/
│   └── tts.js        Serverless endpoint that streams text to Fish Audio and returns MP3
├── server.mjs        Local dev server: static files (never private ones) plus /api/tts
├── tests/            node --test: story endings, private files, voice endpoint
└── .vercelignore     Keeps the env file out of Vercel uploads
```

## How it works

- **No build step.** Every page is plain HTML, CSS and JavaScript. three.js r147 and its add-ons load as classic scripts from jsDelivr.
- **Story data.** The decisions and consequences (`LIFE` and `SIDE_EVENTS`) live in [`story.js`](story.js), which both pages load. [`timelines.js`](timelines.js) adds the text that every unlived branch needs (short names, echoes, futures and the rules for each ending) without changing the questions themselves.
- **Endings** are composed from the choices on each road, so they are deterministic: 3 × 2 × 2 × 3 × 2 × 2 × 2 = 288 lives, each closing on one of four final headlines.
- **The chart inside the game.** `tree.html` opens in a frame above the running scene. The completed run is passed in the frame's address (`#run=…`), which also works from `file://`, where the frame can't read the game's storage. Back closes the frame with a direct call on the same origin, or with `postMessage` across origins.
- **Voice.** The browser points an `<audio>` element at `/api/tts`, which forwards Fish Audio's MP3 stream chunk by chunk and stops generating as soon as the listener goes away. The audio elements are unlocked during a tap and then reused, which is what lets the voice play on iOS.

## Tech stack

- [three.js](https://threejs.org) r147: WebGL rendering, `UnrealBloomPass`, `CSS2DRenderer`, `FBXLoader`
- Plain HTML, CSS and JavaScript, with no framework and no build step
- [Fish Audio](https://fish.audio) for streamed text-to-speech
- Node.js built-in modules for the local server
- [Vercel](https://vercel.com) for hosting and the serverless voice endpoint

## Accessibility and browser support

- Works in recent versions of Chrome, Edge, Firefox and Safari with WebGL and hardware acceleration enabled, on desktops, tablets and phones in both orientations. Sound on is recommended.
- Tested at phone (360 × 740), landscape phone (740 × 340), tablet (768 × 1024) and desktop sizes. The iOS audio unlock has not yet been tried on a physical iPhone.
- Respects `prefers-reduced-motion`: camera moves and the finale are shortened, and the Nexus of Lives drops its pulsing animations.
- Choices, observer mode and the chart can all be used from the keyboard. The chart's nodes are buttons with expanded and collapsed states for screen readers.

## Developers

UNLIVED was designed and built by:

- **ISHIR BHATTACHARYA**
- **RISHI MAHANA**
- **DEBARGHYA BHATTACHARYYA**

## Credits

- Character model: **Eric** (rigged) from [RenderPeople](https://renderpeople.com), used under its licence. The model data in this repository remains under RenderPeople's terms.
- Built for the Anastasia hackathon.

---

<div align="center">

*Every ending is fiction from the archive, never a prediction.*

</div>
