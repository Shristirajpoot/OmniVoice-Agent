import React, { useState } from 'react';

const EMERGENCY_CONTACTS = [
  { label: 'Medical Emergency', number: '108', icon: '🚑', color: '#ef4444', desc: 'Free ambulance service, 24/7' },
  { label: 'Police', number: '100', icon: '🚔', color: '#3b82f6', desc: 'Emergency police response' },
  { label: 'Fire Brigade', number: '101', icon: '🔥', color: '#f97316', desc: 'Fire & rescue services' },
  { label: 'Women Helpline', number: '1091', icon: '👩‍🦱', color: '#ec4899', desc: '24/7 women safety helpline' },
  { label: 'Disaster Management', number: '108', icon: '🌊', color: '#8b5cf6', desc: 'Natural disaster rescue' },
  { label: 'Senior Citizens', number: '14567', icon: '👴', color: '#f59e0b', desc: 'Elder care helpline' },
  { label: 'Disability Helpline', number: '1800-11-0031', icon: '♿', color: '#06b6d4', desc: 'Free disability support' },
  { label: 'Child Helpline', number: '1098', icon: '👶', color: '#10b981', desc: 'CHILDLINE India Foundation' },
  { label: 'Suicide Prevention', number: '9152987821', icon: '💙', color: '#6366f1', desc: 'iCall mental health support' },
  { label: 'Mental Health (NIMHANS)', number: '080-46110007', icon: '🧠', color: '#a78bfa', desc: 'Mental health crisis line' },
];

const SOSPage = () => {
  const [sosTrigger, setSosTrigger] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);

  const handleSOS = () => {
    setSosTrigger(true);
    let count = 5;
    setSosCountdown(count);
    const interval = setInterval(() => {
      count -= 1;
      setSosCountdown(count);
      if (count <= 0) {
        clearInterval(interval);
        setSosCountdown(null);
        setSosTrigger(false);
        alert('🆘 SOS Alert sent! Emergency services notified.\n\nIn a real deployment, this would:\n• Share your GPS location\n• Call emergency services\n• Alert your emergency contacts');
      }
    }, 1000);
  };

  const cancelSOS = () => {
    setSosTrigger(false);
    setSosCountdown(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <span className="badge badge-rose" style={{ marginBottom: '16px' }}>🆘 Emergency Center</span>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '8px' }}>
          Emergency <span className="gradient-text">SOS System</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '500px', margin: '0 auto' }}>
          One-tap emergency alerts with location sharing. Voice-triggered SOS for hands-free emergency response.
        </p>
      </div>

      {/* SOS Button + Alert */}
      <div className="glass-card" style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        {sosTrigger ? (
          <>
            <div style={{
              fontSize: '3rem',
              animation: 'blink 0.5s ease infinite',
            }}>🆘</div>
            <div style={{
              fontSize: '5rem',
              fontWeight: 900,
              color: '#f43f5e',
              fontFamily: "'Space Grotesk', sans-serif",
              animation: 'pulse 0.5s ease infinite',
            }}>{sosCountdown}</div>
            <p style={{ color: '#fb7185', fontWeight: 600, fontSize: '1.1rem' }}>
              Sending SOS alert... Tap cancel to abort
            </p>
            <button className="btn-secondary" onClick={cancelSOS} style={{ width: '200px' }}>
              ✋ Cancel SOS
            </button>
          </>
        ) : (
          <>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
              Press and hold for emergency. Alert will be sent after 5-second countdown.
            </p>
            <button className="sos-button" onClick={handleSOS}>SOS</button>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <span className="badge badge-blue">📍 Location Sharing</span>
              <span className="badge badge-green">🗣️ Voice Triggered</span>
              <span className="badge badge-violet">👥 Contact Alerts</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Say "Emergency", "Help me", or "SOS" to trigger voice-activated emergency response
            </p>
          </>
        )}
      </div>

      {/* Emergency Contacts Grid */}
      <div>
        <h3 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '16px' }}>
          📞 Quick Emergency Contacts
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
          {EMERGENCY_CONTACTS.map((contact, i) => (
            <div key={i}
              onClick={() => setSelectedContact(selectedContact?.number === contact.number ? null : contact)}
              style={{
                padding: '16px',
                borderRadius: '14px',
                border: `1px solid ${selectedContact?.number === contact.number ? contact.color : 'var(--border)'}`,
                background: selectedContact?.number === contact.number ? `${contact.color}10` : 'rgba(255,255,255,0.02)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = contact.color}
              onMouseLeave={e => {
                if (selectedContact?.number !== contact.number)
                  e.currentTarget.style.borderColor = 'var(--border)';
              }}>
              <div style={{
                width: '48px', height: '48px',
                borderRadius: '12px',
                background: `${contact.color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem',
                flexShrink: 0,
              }}>
                {contact.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '2px' }}>{contact.label}</p>
                <p style={{ color: contact.color, fontWeight: 700, fontSize: '1rem', fontFamily: "'Space Grotesk', sans-serif" }}>
                  {contact.number}
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.76rem' }}>{contact.desc}</p>
              </div>
              <a href={`tel:${contact.number}`}
                onClick={e => e.stopPropagation()}
                style={{
                  background: `${contact.color}20`,
                  border: `1px solid ${contact.color}40`,
                  color: contact.color,
                  padding: '8px 12px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  fontFamily: "'Inter', sans-serif",
                  flexShrink: 0,
                }}>
                Call
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Voice SOS info */}
      <div className="glass-card" style={{ padding: '24px', borderColor: 'rgba(244,63,94,0.2)' }}>
        <h4 style={{ fontWeight: 600, marginBottom: '12px' }}>🎙️ Voice-Activated SOS (Vapi Powered)</h4>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>
          When users speak emergency phrases like <strong style={{ color: '#fb7185' }}>"Emergency"</strong>, <strong style={{ color: '#fb7185' }}>"Help"</strong>, or <strong style={{ color: '#fb7185' }}>"SOS"</strong> to the VoiceAble agent,
          the system automatically identifies the emergency intent through Vapi's real-time transcription,
          retrieves the nearest relevant service from Qdrant's knowledge base, and instantly provides
          emergency contact information — all hands-free.
        </p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
          <span className="badge badge-rose">Intent Detection</span>
          <span className="badge badge-blue">Real-time Transcription</span>
          <span className="badge badge-violet">Qdrant Lookup</span>
          <span className="badge badge-green">Auto-Response</span>
        </div>
      </div>
    </div>
  );
};

export default SOSPage;
