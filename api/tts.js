// Speaks a line with the Fish Audio voice model whose ID is set in the environment:
//   FISH_AUDIO_API_KEY   your API key
//   FISH_AUDIO_MODEL_ID  the voice model ID (the id in fish.audio/m/<id>); FISH_AUDIO_VOICE_ID also works
//   FISH_AUDIO_TTS_MODEL optional, the TTS engine (default s2-pro)
//
// GET /api/tts?text=...  (or POST {text}) answers with MP3 audio that is streamed on to the browser
// chunk by chunk as Fish Audio produces it, so an <audio src> pointed here starts speaking within
// about a second instead of waiting for the whole line to be generated.
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return fail(res, 405, 'Method not allowed');
  }
  // Every call is billed to the Fish Audio account. Browsers say where a request comes from and pages can't fake it,
  // so other websites can't use this voice. Scripts can still call it: the spending cap in Fish Audio is the real limit.
  const site = req.headers && req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin' && site !== 'none') {
    return fail(res, 403, 'Forbidden');
  }

  const key = process.env.FISH_AUDIO_API_KEY;
  const voiceId = process.env.FISH_AUDIO_MODEL_ID || process.env.FISH_AUDIO_VOICE_ID;
  if (!key || !voiceId) {
    // without a voice model Fish Audio would quietly answer in its default voice
    return fail(res, 500, 'Set FISH_AUDIO_API_KEY and FISH_AUDIO_MODEL_ID');
  }

  let text = req.method === 'GET'
    ? new URL(req.url, 'http://localhost').searchParams.get('text')
    : (req.body || {}).text;
  if (!text || typeof text !== 'string') {
    return fail(res, 400, 'Missing text');
  }
  text = text.slice(0, 2000);

  const controller = new AbortController();
  // stop generating if the listener goes away (voice turned off, line skipped)
  res.on('close', () => controller.abort());

  try {
    const fishResponse = await fetch('https://api.fish.audio/v1/tts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'model': process.env.FISH_AUDIO_TTS_MODEL || 's2-pro'
      },
      body: JSON.stringify({ text, reference_id: voiceId, format: 'mp3', latency: 'balanced' }),
      signal: controller.signal
    });

    if (!fishResponse.ok || !fishResponse.body) {
      return fail(res, fishResponse.status || 502, await fishResponse.text());
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Accel-Buffering', 'no');
    if (res.flushHeaders) res.flushHeaders();

    for await (const chunk of fishResponse.body) {
      if (res.destroyed) break;
      res.write(chunk);
    }
    res.end();
  } catch (error) {
    if (controller.signal.aborted) return;   // the listener left; nothing to report
    console.error(error);
    if (!res.headersSent) return fail(res, 500, 'TTS failed');
    res.end();
  }
}

function fail(res, status, message) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ error: message }));
}
