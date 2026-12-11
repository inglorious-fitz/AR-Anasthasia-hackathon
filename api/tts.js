// Speaks a line with the Fish Audio voice model whose ID is set in the environment:
//   FISH_AUDIO_API_KEY   your API key
//   FISH_AUDIO_MODEL_ID  the voice model ID (the id in fish.audio/m/<id>); FISH_AUDIO_VOICE_ID also works
//   FISH_AUDIO_TTS_MODEL optional, the TTS engine (default s2-pro)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.FISH_AUDIO_API_KEY;
  const voiceId = process.env.FISH_AUDIO_MODEL_ID || process.env.FISH_AUDIO_VOICE_ID;
  if (!key || !voiceId) {
    // without a voice model Fish Audio would quietly answer in its default voice
    return res.status(500).json({ error: 'Set FISH_AUDIO_API_KEY and FISH_AUDIO_MODEL_ID' });
  }

  const { text } = req.body || {};
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'Missing text' });
  }

  try {
    const fishResponse = await fetch('https://api.fish.audio/v1/tts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'model': process.env.FISH_AUDIO_TTS_MODEL || 's2-pro'
      },
      body: JSON.stringify({ text, reference_id: voiceId, format: 'mp3' })
    });

    if (!fishResponse.ok) {
      return res.status(fishResponse.status).send(await fishResponse.text());
    }

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(Buffer.from(await fishResponse.arrayBuffer()));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'TTS failed' });
  }
}
