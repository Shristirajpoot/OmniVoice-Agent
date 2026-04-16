import React, { useState, useEffect } from 'react';

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
  { code: 'kn', label: 'ಕನ್ನಡ', flag: '🌟' },
  { code: 'ta', label: 'தமிழ்', flag: '🌺' },
];

const Navbar = ({ activePage, setActivePage, language, setLanguage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'voice', label: 'Voice Agent', icon: '🎙️' },
    { id: 'knowledge', label: 'Knowledge', icon: '📚' },
    { id: 'sos', label: 'SOS', icon: '🆘' },
    { id: 'about', label: 'About', icon: 'ℹ️' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(5, 8, 16, 0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        onClick={() => setActivePage('home')}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.2rem',
        }}>🎙️</div>
        <span style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: '1.1rem',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>VoiceAble</span>
        <span className="badge badge-violet" style={{ fontSize: '0.65rem' }}>PS-3</span>
      </div>

      {/* Desktop Nav */}
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        {navItems.map(item => (
          <button key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{
              background: activePage === item.id ? 'rgba(59,130,246,0.15)' : 'transparent',
              border: activePage === item.id ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent',
              color: activePage === item.id ? '#60a5fa' : 'rgba(255,255,255,0.6)',
              padding: '7px 14px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '0.85rem',
              transition: 'all 0.2s',
              display: 'flex', gap: '6px', alignItems: 'center',
            }}>
            <span>{item.icon}</span>
            <span style={{ display: item.id === 'sos' ? 'block' : 'block' }}>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Language selector */}
      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
        {LANGUAGES.map(lang => (
          <button key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`lang-pill ${language === lang.code ? 'active' : ''}`}
            style={{ fontFamily: "'Inter', sans-serif" }}>
            <span>{lang.flag}</span>
            <span style={{ fontSize: '0.78rem' }}>{lang.code.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
