import React, { useState } from 'react';

const ACCESS_MODES = [
  {
    id: 'visual',
    icon: '👁️',
    title: 'Visual Impairment',
    desc: 'Complete voice navigation, screen reader optimized',
    features: ['Voice-guided menus', 'Audio descriptions', 'Keyboard shortcuts', 'High contrast mode'],
    color: '#3b82f6',
  },
  {
    id: 'motor',
    icon: '✋',
    title: 'Motor Disabilities',
    desc: 'Hands-free operation with voice commands',
    features: ['Voice-only control', 'Large touch targets', 'Switch access', 'Eye tracking ready'],
    color: '#10b981',
  },
  {
    id: 'cognitive',
    icon: '🧠',
    title: 'Cognitive Support',
    desc: 'Simplified language and step-by-step guidance',
    features: ['Simple language', 'Step-by-step help', 'Repeat on request', 'Icon-based UI'],
    color: '#8b5cf6',
  },
  {
    id: 'elderly',
    icon: '👴',
    title: 'Elderly Users',
    desc: 'Large text, slow speech, familiar voice interaction',
    features: ['Large fonts', 'Slow speech rate', 'Simple commands', 'Family alert system'],
    color: '#f59e0b',
  },
  {
    id: 'literacy',
    icon: '📖',
    title: 'Low Literacy',
    desc: 'Voice-only interaction, no reading required',
    features: ['Voice only mode', 'Icon navigation', 'Regional languages', 'Audio menus'],
    color: '#f43f5e',
  },
  {
    id: 'rural',
    icon: '🌾',
    title: 'Rural Access',
    desc: 'Works on low connectivity, supports 2G networks',
    features: ['2G compatible', 'Offline mode', 'Low data usage', 'Local language'],
    color: '#06b6d4',
  },
];

const IMPACT_METRICS = [
  { value: '300M+', label: 'Potential beneficiaries in India', icon: '🇮🇳' },
  { value: '10,000+', label: 'Govt schemes in knowledge base', icon: '📋' },
  { value: '<500ms', label: 'Average voice response time', icon: '⚡' },
  { value: '4', label: 'Indian languages supported', icon: '🌐' },
];

const HomePage = ({ setActivePage }) => {
  const [activeMode, setActiveMode] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
      {/* Hero Section */}
      <section style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '120px 20px 60px',
        position: 'relative',
      }}>
        {/* Floating badge */}
        <div style={{
          display: 'inline-flex', gap: '10px', alignItems: 'center',
          padding: '8px 20px',
          borderRadius: '100px',
          background: 'rgba(59,130,246,0.1)',
          border: '1px solid rgba(59,130,246,0.25)',
          marginBottom: '32px',
          animation: 'fadeInUp 0.6s ease forwards',
        }}>
          <span className="status-dot online" />
          <span style={{ fontSize: '0.85rem', color: '#60a5fa', fontWeight: 500 }}>
            HackBLR 2026 · PS-3 · Voice AI for Accessibility
          </span>
        </div>

        {/* Main heading */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          marginBottom: '24px',
          fontFamily: "'Space Grotesk', sans-serif",
          animation: 'fadeInUp 0.6s 0.1s ease both',
        }}>
          Voice AI That
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Empowers Everyone</span>
        </h1>

        <p style={{
          color: 'var(--text-secondary)',
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          lineHeight: 1.8,
          maxWidth: '600px',
          marginBottom: '40px',
          animation: 'fadeInUp 0.6s 0.2s ease both',
        }}>
          AI-powered voice agent giving <strong style={{ color: 'var(--text-primary)' }}>300M+ disabled, elderly, and low-literacy</strong> Indians
          hands-free access to government schemes, healthcare, and emergency services.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center',
          animation: 'fadeInUp 0.6s 0.3s ease both',
        }}>
          <button className="btn-primary" onClick={() => setActivePage('voice')}
            style={{ fontSize: '1rem', padding: '14px 32px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            🎙️ Start Voice Session
          </button>
          <button className="btn-secondary" onClick={() => setActivePage('knowledge')}
            style={{ fontSize: '1rem', padding: '14px 32px' }}>
            📚 Browse Knowledge Base
          </button>
        </div>

        {/* Tech badges */}
        <div style={{
          display: 'flex', gap: '10px', marginTop: '32px', flexWrap: 'wrap', justifyContent: 'center',
          animation: 'fadeInUp 0.6s 0.4s ease both',
        }}>
          <span className="badge badge-blue">⚡ Vapi Voice AI</span>
          <span className="badge badge-violet">🔍 Qdrant Vector DB</span>
          <span className="badge badge-green">🧠 GPT-4o</span>
          <span className="badge badge-cyan">🌐 4 Languages</span>
          <span className="badge badge-amber">♿ WCAG AA</span>
        </div>
      </section>

      {/* Impact Metrics */}
      <section>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
        }}>
          {IMPACT_METRICS.map((m, i) => (
            <div key={i} className="glass-card" style={{ padding: '28px', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{m.icon}</div>
              <div style={{
                fontSize: '2.2rem', fontWeight: 800,
                fontFamily: "'Space Grotesk', sans-serif",
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '6px',
              }}>{m.value}</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Accessibility Modes */}
      <section>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="badge badge-violet" style={{ marginBottom: '16px' }}>♿ Designed for Everyone</span>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '10px' }}>
            Who We <span className="gradient-text">Serve</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '480px', margin: '0 auto' }}>
            VoiceAble is purpose-built for users who face barriers with traditional digital interfaces.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {ACCESS_MODES.map((mode) => (
            <div key={mode.id}
              className="feature-card"
              onClick={() => setActiveMode(activeMode === mode.id ? null : mode.id)}
              style={{ borderColor: activeMode === mode.id ? mode.color : undefined }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px', flexShrink: 0,
                  background: `${mode.color}20`, border: `1px solid ${mode.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
                }}>{mode.icon}</div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px', color: mode.color }}>
                    {mode.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5 }}>{mode.desc}</p>
                </div>
              </div>
              {activeMode === mode.id && (
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {mode.features.map(f => (
                      <span key={f} style={{
                        background: `${mode.color}15`, color: mode.color,
                        border: `1px solid ${mode.color}25`,
                        padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 500,
                      }}>✓ {f}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>
            How It <span className="gradient-text">Works</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {[
            { step: '01', title: 'Speak', desc: 'User speaks their query in any Indian language', icon: '🗣️', color: '#3b82f6' },
            { step: '02', title: 'Transcribe', desc: 'Vapi transcribes speech with en-IN optimized Deepgram', icon: '✍️', color: '#8b5cf6' },
            { step: '03', title: 'Search', desc: 'Query is vectorized and semantically searched in Qdrant', icon: '🔍', color: '#06b6d4' },
            { step: '04', title: 'Respond', desc: 'GPT-4o generates a voice-friendly response via Vapi', icon: '🔊', color: '#10b981' },
          ].map((step, i) => (
            <div key={i} style={{
              padding: '28px', borderRadius: '16px',
              border: `1px solid ${step.color}25`,
              background: `${step.color}08`,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: '16px', right: '16px',
                fontSize: '3rem', fontWeight: 900, color: `${step.color}15`,
                fontFamily: "'Space Grotesk', sans-serif",
              }}>{step.step}</div>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{step.icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: step.color, marginBottom: '8px' }}>{step.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        textAlign: 'center',
        padding: '60px 20px',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(139,92,246,0.08) 100%)',
        border: '1px solid rgba(59,130,246,0.12)',
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '12px' }}>
          Ready to <span className="gradient-text">Experience VoiceAble</span>?
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', fontSize: '0.95rem' }}>
          Press start and speak naturally — your voice is your interface.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => setActivePage('voice')}
            style={{ fontSize: '1rem', padding: '14px 36px' }}>
            🎙️ Try Voice Agent
          </button>
          <button className="btn-secondary" onClick={() => setActivePage('sos')}
            style={{ fontSize: '1rem', padding: '14px 36px' }}>
            🆘 Emergency SOS
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
