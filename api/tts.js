export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing text' });
    }

    const fishResponse = await fetch(
      'https://api.fish.audio/v1/tts',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.FISH_AUDIO_API_KEY}`,
          'Content-Type': 'application/json',
          'model': 's3-pro'
        },
        body: JSON.stringify({
          text: text,
          reference_id: process.env.FISH_AUDIO_VOICE_ID,
          format: 'mp3'
        })
      }
    );

    if (!fishResponse.ok) {
      const error = await fishResponse.text();
      return res.status(fishResponse.status).send(error);
    }

    const audio = Buffer.from(
      await fishResponse.arrayBuffer()
    );

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'no-store');

    return res.status(200).send(audio);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'TTS failed' });
  }
}