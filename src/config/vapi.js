// Vapi Voice AI Configuration
export const VAPI_CONFIG = {
  apiKey: import.meta.env.VITE_VAPI_API_KEY || '',
  assistantId: import.meta.env.VITE_VAPI_ASSISTANT_ID || '',

  // Inline assistant config — used only when assistantId is empty
  // NOTE: This requires OpenAI to be connected in your Vapi dashboard
  assistantConfig: {
    name: 'VoiceAble',
    firstMessage:
      'Hello! I am VoiceAble, your AI accessibility assistant. I can help you find government schemes, healthcare info, and emergency services. How can I help you today?',
    model: {
      provider: 'openai',
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are VoiceAble, an AI voice accessibility assistant for India.
Help visually impaired, elderly, and low-literacy users access:
- Government welfare schemes (PM Jan Dhan, MGNREGA, disability benefits)
- Healthcare (call 108 for ambulance, Ayushman Bharat)
- Emergency helplines (Police: 100, Women: 1091, Senior: 14567)
- Education & digital literacy programs

Rules:
- Use simple, clear language
- Keep responses short and voice-friendly
- Say phone numbers digit by digit
- Be empathetic and patient
- Support English, Hindi, Kannada, Tamil`,
        },
      ],
    },
    voice: {
      provider: 'openai',
      voiceId: 'alloy',
    },
    transcriber: {
      provider: 'deepgram',
      model: 'nova-2',
      language: 'en-IN',
    },
  },
};

export const QDRANT_CONFIG = {
  // Dev: Vite proxy strips /qdrant-api and forwards to cloud.qdrant.io:6333
  // Prod: direct cloud URL
  url: import.meta.env.DEV
    ? '/qdrant-api'
    : (import.meta.env.VITE_QDRANT_URL + ':6333' || 'https://your-cluster.qdrant.io:6333'),
  apiKey: import.meta.env.VITE_QDRANT_API_KEY || '',
  collectionName: 'voiceable_knowledge',
};
