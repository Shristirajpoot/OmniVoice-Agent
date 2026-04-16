import React, { useState, useEffect, useRef } from 'react';
import { startVoiceCall, stopVoiceCall, setMuted } from '../services/vapiService.js';
import { searchKnowledge } from '../services/qdrantService.js';
import { VAPI_CONFIG } from '../config/vapi.js';

// Wave animation bars
const WaveVisualizer = ({ active, color = '#3b82f6' }) => {
  const bars = Array.from({ length: 24 }, (_, i) => ({
    delay: `${(i * 0.08) % 0.8}s`,
    height: active ? `${20 + Math.random() * 60}%` : '15%',
  }));

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '4px',
      height: '60px', padding: '0 8px',
    }}>
      {bars.map((bar, i) => (
        <div key={i} className="wave-bar" style={{
          height: active ? undefined : '4px',
          animationDelay: bar.delay,
          animationPlayState: active ? 'running' : 'paused',
          opacity: active ? 1 : 0.3,
          background: active
            ? `linear-gradient(to top, #3b82f6, #8b5cf6)`
            : 'rgba(255,255,255,0.2)',
          transform: 'scaleY(1)',
          transformOrigin: 'center',
        }} />
      ))}
    </div>
  );
};

const VoiceAgent = ({ language }) => {
  const [callStatus, setCallStatus] = useState('idle'); // idle | connecting | active | ended
  const [isMutedState, setIsMutedState] = useState(false);
  const [transcript, setTranscript] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [vapiError, setVapiError] = useState(null);
  const [currentTip, setCurrentTip] = useState(0);
  const chatEndRef = useRef(null);

  const VOICE_TIPS = [
    '💬 Ask about government schemes for disabled persons',
    '🏥 Say "I need emergency help" for instant emergency contacts',
    '📚 Ask "What education scholarships exist for me?"',
    '💰 Say "Tell me about Jan Dhan Yojana"',
    '👴 Ask "What benefits are available for senior citizens?"',
    '🌾 Say "How to apply for ration card?"',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip(t => (t + 1) % VOICE_TIPS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript]);

  const handleStartCall = async () => {
    setCallStatus('connecting');
    setVapiError(null);
    setTranscript([]);

    // ── Warm up AudioContext from user gesture BEFORE Vapi/Daily.co init ──
    // Fixes: KrispInitError: AudioWorkletNode cannot be created: No execution context
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        await ctx.resume(); // Must be called from user gesture (button click)
        // Keep alive — closing here can cause the same issue in some browsers
        window.__vapiAudioCtx = ctx;
        console.log('🔊 AudioContext state:', ctx.state);
      }
    } catch (e) {
      console.warn('AudioContext warmup (non-fatal):', e.message);
    }

    const success = await startVoiceCall(
      // onCallStart
      () => {
        setCallStatus('active');
        setTranscript([{
          role: 'assistant',
          content: language === 'hi'
            ? 'नमस्ते! मैं VoiceAble हूं। आप मुझसे सरकारी योजनाओं, स्वास्थ्य सेवाओं, या किसी भी मदद के बारे में पूछ सकते हैं।'
            : 'Hello! I\'m VoiceAble, your voice accessibility assistant. How can I help you today?',
          timestamp: new Date().toLocaleTimeString(),
        }]);
      },
      // onCallEnd
      () => {
        setCallStatus('ended');
      },
      // onMessage
      (msg) => {
        if (msg.type === 'transcript') {
          setTranscript(prev => {
            // Update last message if streaming, else add new
            const last = prev[prev.length - 1];
            if (last && last.role === msg.role && msg.transcriptType === 'partial') {
              return [...prev.slice(0, -1), {
                role: msg.role,
                content: msg.transcript,
                timestamp: new Date().toLocaleTimeString(),
              }];
            }
            return [...prev, {
              role: msg.role,
              content: msg.transcript,
              timestamp: new Date().toLocaleTimeString(),
            }];
          });
        }
      },
      // onError
      (err) => {
        setCallStatus('idle');
        setVapiError(err?.message || 'Failed to connect. Please check your Vapi API key.');
      },
    );

    if (!success) {
      setCallStatus('idle');
    }
  };

  const handleEndCall = () => {
    stopVoiceCall();
    setCallStatus('ended');
  };

  const handleMuteToggle = () => {
    setMuted(!isMutedState);
    setIsMutedState(!isMutedState);
  };

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    setSearching(true);
    try {
      const results = await searchKnowledge(searchQuery, 4);
      setSearchResults(results);
    } finally {
      setSearching(false);
    }
  };

  const statusColor = {
    idle: '#475569',
    connecting: '#f59e0b',
    active: '#10b981',
    ended: '#3b82f6',
  };

  const statusLabel = {
    idle: 'Ready to connect',
    connecting: 'Connecting...',
    active: 'Live • Voice Active',
    ended: 'Session ended',
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

      {/* Left: Voice Panel */}
      <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Header */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <span className="status-dot" style={{
              background: statusColor[callStatus],
              boxShadow: callStatus === 'active' ? `0 0 12px ${statusColor[callStatus]}` : 'none',
            }} />
            <span style={{ fontSize: '0.85rem', color: statusColor[callStatus], fontWeight: 600 }}>
              {statusLabel[callStatus]}
            </span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '6px' }}>
            🎙️ Voice AI Agent
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
            Powered by <strong style={{ color: '#60a5fa' }}>Vapi</strong> — Speak naturally in any language to access information and services.
          </p>
        </div>

        {/* Waveform Visualizer */}
        <div style={{
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '12px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          border: callStatus === 'active' ? '1px solid rgba(59,130,246,0.3)' : '1px solid var(--border)',
        }}>
          <WaveVisualizer active={callStatus === 'active'} />
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            {callStatus === 'active' ? 'Listening • Speak clearly into your microphone' :
             callStatus === 'connecting' ? 'Establishing secure connection...' :
             'Press Start to begin your voice session'}
          </p>
        </div>

        {/* Tip rotator */}
        <div style={{
          padding: '12px 16px',
          borderRadius: '10px',
          background: 'rgba(59,130,246,0.06)',
          border: '1px solid rgba(59,130,246,0.15)',
          minHeight: '48px',
        }}>
          <p style={{ fontSize: '0.84rem', color: '#93c5fd', transition: 'all 0.4s ease' }}>
            {VOICE_TIPS[currentTip]}
          </p>
        </div>

        {/* Setup guide when no assistant ID */}
        {!VAPI_CONFIG.assistantId && callStatus === 'idle' && (
          <div style={{
            padding: '14px 16px', borderRadius: '10px',
            background: 'rgba(245,158,11,0.06)',
            border: '1px solid rgba(245,158,11,0.2)',
          }}>
            <p style={{ fontSize: '0.82rem', color: '#fbbf24', fontWeight: 600, marginBottom: '6px' }}>⚙️ Setup Required for Best Experience</p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              For full voice AI: go to{' '}
              <a href="https://dashboard.vapi.ai" target="_blank" rel="noreferrer"
                style={{ color: '#60a5fa' }}>dashboard.vapi.ai</a>
              {' '}→ Assistants → Create → copy the ID → paste in <code style={{background:'rgba(255,255,255,0.08)', padding:'1px 6px', borderRadius:'4px'}}>.env</code> as <code style={{background:'rgba(255,255,255,0.08)', padding:'1px 6px', borderRadius:'4px'}}>VITE_VAPI_ASSISTANT_ID</code>
            </p>
          </div>
        )}

        {/* Error */}
        {vapiError && (
          <div style={{
            padding: '14px 16px', borderRadius: '10px',
            background: 'rgba(244,63,94,0.08)',
            border: '1px solid rgba(244,63,94,0.2)',
          }}>
            <p style={{ fontSize: '0.82rem', color: '#fb7185', fontWeight: 600, marginBottom: '4px' }}>⚠️ Connection Failed</p>
            <p style={{ fontSize: '0.79rem', color: '#fca5a5', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{vapiError}</p>
          </div>
        )}

        {/* Controls */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {callStatus === 'idle' || callStatus === 'ended' ? (
            <button className="btn-primary" style={{ flex: 1 }} onClick={handleStartCall}>
              🎙️ Start Voice Session
            </button>
          ) : callStatus === 'connecting' ? (
            <>
              <button className="btn-secondary" style={{ flex: 1 }} disabled>
                <span style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="spinner" />
                  Connecting... (allow mic)
                </span>
              </button>
              <button className="btn-danger" style={{ padding: '12px 16px' }}
                onClick={() => { stopVoiceCall(); setCallStatus('idle'); setVapiError(null); }}>
                ✕
              </button>
            </>
          ) : (
            <>
              <button onClick={handleMuteToggle} className="btn-secondary" style={{ flex: 1 }}>
                {isMutedState ? '🔇 Unmute' : '🎤 Mute'}
              </button>
              <button onClick={handleEndCall} className="btn-danger" style={{ flex: 1 }}>
                📵 End Call
              </button>
            </>
          )}
        </div>

        {/* Vapi badge */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
          <span className="badge badge-blue">⚡ Vapi Voice AI</span>
          <span className="badge badge-violet">🧠 GPT-4o</span>
          <span className="badge badge-cyan">🇮🇳 en-IN</span>
        </div>
      </div>

      {/* Right: Transcript + Search */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Transcript */}
        <div className="glass-card" style={{ padding: '24px', flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontWeight: 600, fontSize: '1rem' }}>💬 Transcript</h3>
            {transcript.length > 0 && (
              <button onClick={() => setTranscript([])}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}>
                Clear
              </button>
            )}
          </div>

          <div style={{
            maxHeight: '280px', overflowY: 'auto',
            display: 'flex', flexDirection: 'column', gap: '12px',
            paddingRight: '4px',
          }}>
            {transcript.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🎙️</div>
                <p style={{ fontSize: '0.85rem' }}>Your conversation will appear here</p>
              </div>
            ) : transcript.map((msg, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column',
                alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: '4px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {msg.role === 'user' ? 'You' : '🤖 VoiceAble'} • {msg.timestamp}
                </span>
                <div className={`chat-bubble ${msg.role === 'user' ? 'user' : 'assistant'}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Knowledge Search */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '12px' }}>
            🔍 Search Knowledge Base
            <span style={{ marginLeft: '8px' }}>
              <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>Qdrant</span>
            </span>
          </h3>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <input
              className="input-field"
              placeholder="Search schemes, helplines, services..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap', padding: '12px 16px' }}>
              {searching ? <div className="spinner" /> : '🔍'}
            </button>
          </form>

          <div style={{ maxHeight: '220px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {searchResults.map((result, i) => (
              <div key={i} style={{
                padding: '12px 14px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#60a5fa' }}>{result.title}</span>
                  {result.helpline && (
                    <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>📞 {result.helpline}</span>
                  )}
                </div>
                <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {result.content.substring(0, 120)}...
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceAgent;
