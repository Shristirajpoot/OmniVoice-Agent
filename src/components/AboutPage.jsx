import React from 'react';

const STATS = [
  { number: '300M+', label: 'Disabled people in India', icon: '♿' },
  { number: '120M+', label: 'Elderly requiring assistance', icon: '👴' },
  { number: '250M+', label: 'Low-literacy adults', icon: '📖' },
  { number: '65%', label: 'Rural internet gap', icon: '🌾' },
];

const FEATURES = [
  {
    icon: '🎙️',
    title: 'Voice-First Navigation',
    desc: 'Complete hands-free navigation for visually impaired users. No reading or tapping required.',
    color: '#3b82f6',
    badge: 'Vapi',
  },
  {
    icon: '🧠',
    title: 'Semantic Knowledge Search',
    desc: 'Vector-powered search across 10,000+ govt schemes, helplines, and resources via Qdrant.',
    color: '#8b5cf6',
    badge: 'Qdrant',
  },
  {
    icon: '🌐',
    title: 'Multilingual Support',
    desc: 'Supports English, Hindi, Kannada, and Tamil for maximum regional accessibility.',
    color: '#06b6d4',
    badge: 'AI',
  },
  {
    icon: '🆘',
    title: 'Emergency SOS',
    desc: 'Voice-triggered emergency alerts with location sharing and auto-dial to relevant helplines.',
    color: '#f43f5e',
    badge: 'Safety',
  },
  {
    icon: '♿',
    title: 'WCAG AA Compliant',
    desc: 'Full screen reader support, keyboard navigation, and high-contrast accessible design.',
    color: '#10b981',
    badge: 'A11y',
  },
  {
    icon: '📱',
    title: 'Offline Fallback',
    desc: 'Core functionality works offline using cached knowledge base for remote & rural areas.',
    color: '#f59e0b',
    badge: 'PWA',
  },
];

const TECH_STACK = [
  { name: 'Vapi', role: 'Voice AI Agent Platform', icon: '🎙️', color: '#3b82f6' },
  { name: 'Qdrant', role: 'Vector Database & Semantic Search', icon: '🔍', color: '#8b5cf6' },
  { name: 'GPT-4o', role: 'Language Understanding & Response', icon: '🧠', color: '#10b981' },
  { name: 'Deepgram', role: 'Speech Recognition (en-IN)', icon: '🎧', color: '#f59e0b' },
  { name: 'React', role: 'Accessible Frontend UI', icon: '⚛️', color: '#06b6d4' },
  { name: 'PlayHT', role: 'Natural TTS Voice Synthesis', icon: '🔊', color: '#f43f5e' },
];

const AboutPage = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
    {/* Hero */}
    <div style={{ textAlign: 'center' }}>
      <span className="badge badge-violet" style={{ marginBottom: '20px' }}>♿ PS-3 · HackBLR 2026</span>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '16px' }}>
        Voice AI for <span className="gradient-text">Accessibility</span><br />
        & Societal Impact
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.8 }}>
        VoiceAble bridges India's digital divide by giving 300M+ disabled, elderly, and low-literacy citizens
        voice-first access to government schemes, healthcare, emergency services, and education resources.
      </p>
    </div>

    {/* Problem Statement */}
    <div className="glass-card" style={{ padding: '32px' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <span>🎯</span> The Problem
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {STATS.map((stat, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{stat.icon}</div>
            <div className="stat-number">{stat.number}</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', marginTop: '6px' }}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Features Grid */}
    <div>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>
        Core <span className="gradient-text">Features</span>
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {FEATURES.map((feat, i) => (
          <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <div style={{
                width: '52px', height: '52px', borderRadius: '14px', flexShrink: 0,
                background: `${feat.color}20`, border: `1px solid ${feat.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
              }}>
                {feat.icon}
              </div>
              <div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                  <h3 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{feat.title}</h3>
                  <span style={{
                    background: `${feat.color}20`, color: feat.color, border: `1px solid ${feat.color}30`,
                    padding: '2px 8px', borderRadius: '100px', fontSize: '0.67rem', fontWeight: 700,
                  }}>{feat.badge}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', lineHeight: 1.6 }}>{feat.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Tech Stack */}
    <div>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>
        Technology <span className="gradient-text">Stack</span>
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
        {TECH_STACK.map((tech, i) => (
          <div key={i} style={{
            padding: '20px',
            borderRadius: '14px',
            border: `1px solid ${tech.color}25`,
            background: `${tech.color}08`,
            display: 'flex',
            gap: '14px',
            alignItems: 'center',
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: `${tech.color}20`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', flexShrink: 0,
            }}>{tech.icon}</div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '0.95rem', color: tech.color }}>{tech.name}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{tech.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Architecture Diagram */}
    <div className="glass-card" style={{ padding: '32px' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '24px', textAlign: 'center' }}>
        🏗️ System Architecture
      </h2>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '0', flexWrap: 'wrap', rowGap: '16px',
      }}>
        {[
          { label: 'User\n(Voice)', icon: '👤', color: '#3b82f6' },
          { arrow: '→', label: 'Vapi\nVoice AI', icon: '🎙️', color: '#8b5cf6' },
          { arrow: '→', label: 'GPT-4o\nLLM', icon: '🧠', color: '#10b981' },
          { arrow: '→', label: 'Qdrant\nVector DB', icon: '🔍', color: '#f59e0b' },
          { arrow: '→', label: 'Response\n(Voice)', icon: '🔊', color: '#f43f5e' },
        ].map((item, i) => (
          <React.Fragment key={i}>
            {item.arrow && (
              <div style={{ color: 'var(--text-muted)', fontSize: '1.4rem', padding: '0 8px' }}>{item.arrow}</div>
            )}
            <div style={{
              textAlign: 'center', padding: '16px 20px', borderRadius: '14px',
              border: `1px solid ${item.color}30`, background: `${item.color}10`, minWidth: '100px',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{item.icon}</div>
              <div style={{ fontSize: '0.76rem', color: item.color, fontWeight: 600, lineHeight: 1.4, whiteSpace: 'pre-line' }}>
                {item.label}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>

    {/* Team / HackBLR Info */}
    <div style={{
      textAlign: 'center', padding: '32px',
      borderRadius: '20px',
      background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))',
      border: '1px solid rgba(59,130,246,0.15)',
    }}>
      <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🏆</div>
      <h3 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '8px' }}>
        Built for <span className="gradient-text">HackBLR 2026</span>
      </h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '16px' }}>
        PS-3 · Voice AI Agent for Accessibility & Societal Impact<br />
        Hosted by Geek Room · April 26, 2026 · Bengaluru, India
      </p>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <span className="badge badge-blue">Vapi ✓</span>
        <span className="badge badge-violet">Qdrant ✓</span>
        <span className="badge badge-green">Real-world Impact ✓</span>
        <span className="badge badge-amber">Prize Pool: ₹35K+</span>
      </div>
    </div>
  </div>
);

export default AboutPage;
