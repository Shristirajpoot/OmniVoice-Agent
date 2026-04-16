import React, { useState, useEffect } from 'react';
import './index.css';
import { initQdrant } from './services/qdrantService.js';
import Navbar from './components/Navbar.jsx';
import HomePage from './components/HomePage.jsx';
import VoiceAgent from './components/VoiceAgent.jsx';
import KnowledgeBase from './components/KnowledgeBase.jsx';
import SOSPage from './components/SOSPage.jsx';
import AboutPage from './components/AboutPage.jsx';

const PAGE_TITLES = {
  home: 'VoiceAble — Voice AI for Accessibility',
  voice: 'Voice Agent — VoiceAble',
  knowledge: 'Knowledge Base — VoiceAble',
  sos: 'Emergency SOS — VoiceAble',
  about: 'About — VoiceAble',
};

function App() {
  const [activePage, setActivePage] = useState('home');
  const [language, setLanguage] = useState('en');

  // Initialize Qdrant collection + seed data on first load
  useEffect(() => {
    initQdrant().then(ok => {
      if (ok) console.log('✅ Qdrant ready');
      else console.warn('⚠️ Running with local knowledge base');
    });
  }, []);

  const handleSetPage = (page) => {
    setActivePage(page);
    document.title = PAGE_TITLES[page] || 'VoiceAble';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage setActivePage={handleSetPage} />;
      case 'voice':
        return <VoiceAgent language={language} />;
      case 'knowledge':
        return <KnowledgeBase />;
      case 'sos':
        return <SOSPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage setActivePage={handleSetPage} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Background */}
      <div className="bg-grid" />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      {/* Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={handleSetPage}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Content */}
      <main style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: activePage === 'home' ? '0 24px' : '88px 24px 60px',
        minHeight: '100vh',
      }}>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 1,
        borderTop: '1px solid var(--border)',
        padding: '24px',
        textAlign: 'center',
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
          🎙️ <strong style={{ color: 'var(--text-secondary)' }}>VoiceAble</strong> — Built for HackBLR 2026 · PS-3 · Voice AI for Accessibility & Societal Impact
          &nbsp;·&nbsp; Powered by <span style={{ color: '#60a5fa' }}>Vapi</span> + <span style={{ color: '#a78bfa' }}>Qdrant</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
