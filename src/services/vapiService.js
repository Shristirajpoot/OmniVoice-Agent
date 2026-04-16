// Vapi Voice Service - manages voice agent lifecycle
// @vapi-ai/web uses CJS exports.default pattern — must unwrap
import VapiModule from '@vapi-ai/web';

// Handle both CJS (exports.default) and ESM (default export)
const VapiClass = VapiModule?.default ?? VapiModule;

import { VAPI_CONFIG } from '../config/vapi.js';

let vapiInstance = null;

export const getVapi = () => {
  if (!vapiInstance) {
    if (typeof VapiClass !== 'function') {
      throw new Error(
        `Vapi SDK not loaded correctly. Got: ${typeof VapiClass}. ` +
        `Keys: ${Object.keys(VapiModule || {}).join(', ')}`
      );
    }
    vapiInstance = new VapiClass(VAPI_CONFIG.apiKey);
  }
  return vapiInstance;
};

// Start a voice call — with 15s timeout if mic/call never starts
export const startVoiceCall = async (onCallStart, onCallEnd, onMessage, onError) => {
  // Reset instance each time so Daily.co picks up the warm AudioContext
  if (vapiInstance) {
    try { vapiInstance.removeAllListeners(); vapiInstance.stop(); } catch (_) {}
    vapiInstance = null;
  }

  let vapi;
  try {
    vapi = getVapi();
  } catch (err) {
    console.error('❌ Vapi init failed:', err.message);
    onError?.({ message: `Vapi SDK error: ${err.message}` });
    return false;
  }

  // Timeout — if call-start doesn't fire in 15s, bail out
  let callStarted = false;
  const timeoutId = setTimeout(() => {
    if (!callStarted) {
      try { vapi.stop(); } catch (_) {}
      onError?.({
        message:
          'Connection timed out (15s).\n' +
          'Check: microphone permission allowed in browser\n' +
          'Check: Vapi API key & Assistant ID are correct\n' +
          'Check: Vapi account has credits',
      });
    }
  }, 15000);

  vapi.on('call-start', () => {
    callStarted = true;
    clearTimeout(timeoutId);
    console.log('✅ Vapi call started — mic active');
    onCallStart?.();
  });

  vapi.on('call-end', (reason) => {
    callStarted = false;
    clearTimeout(timeoutId);
    console.log('📵 Vapi call ended. Reason:', JSON.stringify(reason));
    onCallEnd?.();
  });

  vapi.on('message', (msg) => {
    onMessage?.(msg);
  });

  vapi.on('error', (err) => {
    clearTimeout(timeoutId);
    console.error('❌ Vapi error event:', err);
    onError?.(err);
  });

  vapi.on('speech-start', () => console.log('🔊 Assistant speaking'));
  vapi.on('speech-end',   () => console.log('🔇 Done speaking'));

  try {
    const hasAssistantId =
      VAPI_CONFIG.assistantId && VAPI_CONFIG.assistantId.trim() !== '';

    if (hasAssistantId) {
      console.log('🎙️ Starting Vapi with assistant ID:', VAPI_CONFIG.assistantId);
      // No overrides — Vapi's PAYG credits handle GPT-4.1 + TTS + STT
      await vapi.start(VAPI_CONFIG.assistantId);
    } else {
      console.log('🎙️ Starting Vapi with inline config...');
      await vapi.start(VAPI_CONFIG.assistantConfig);
    }
    return true;
  } catch (err) {
    clearTimeout(timeoutId);
    console.error('❌ vapi.start() threw:', err);
    onError?.({
      message:
        err?.message ||
        'Failed to start voice session. Check your Vapi API key.',
    });
    return false;
  }
};

export const stopVoiceCall = () => {
  try { getVapi().stop(); } catch (e) { console.warn('stop():', e); }
};

export const sendToAssistant = (text) => {
  try {
    getVapi().send({
      type: 'add-message',
      message: { role: 'user', content: text },
    });
  } catch (e) { console.warn('send():', e); }
};

export const setMuted = (muted) => {
  try { getVapi().setMuted(muted); } catch (_) {}
};
