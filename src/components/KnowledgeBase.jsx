import React, { useState, useEffect } from 'react';
import { MOCK_KNOWLEDGE_BASE, searchKnowledge, getByCategory } from '../services/qdrantService.js';

const CATEGORY_CONFIG = {
  government: { label: 'Government Schemes', icon: '🏛️', color: '#3b82f6' },
  healthcare: { label: 'Healthcare', icon: '🏥', color: '#10b981' },
  education: { label: 'Education', icon: '📚', color: '#8b5cf6' },
  women: { label: "Women's Safety", icon: '👩', color: '#f43f5e' },
  senior: { label: 'Senior Citizens', icon: '👴', color: '#f59e0b' },
  employment: { label: 'Employment', icon: '💼', color: '#06b6d4' },
};

const KnowledgeCard = ({ item, expanded, onToggle }) => {
  const cfg = CATEGORY_CONFIG[item.category] || { label: item.category, icon: '📋', color: '#94a3b8' };

  return (
    <div onClick={onToggle} className="feature-card" style={{ cursor: 'pointer' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <span style={{
              background: `${cfg.color}20`,
              color: cfg.color,
              border: `1px solid ${cfg.color}30`,
              padding: '3px 10px',
              borderRadius: '100px',
              fontSize: '0.72rem',
              fontWeight: 600,
            }}>
              {cfg.icon} {cfg.label}
            </span>
            {item.helpline && (
              <span className="badge badge-green" style={{ fontSize: '0.68rem' }}>
                📞 {item.helpline}
              </span>
            )}
          </div>
          <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '6px', color: 'var(--text-primary)' }}>
            {item.title}
          </h4>
          <p style={{
            fontSize: '0.83rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            overflow: 'hidden',
            maxHeight: expanded ? 'none' : '3em',
            transition: 'max-height 0.3s ease',
          }}>
            {item.content}
          </p>
        </div>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flexShrink: 0 }}>
          {expanded ? '▲' : '▼'}
        </span>
      </div>
      {expanded && item.tags && (
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '12px' }}>
          {item.tags.map(tag => (
            <span key={tag} className="badge badge-blue" style={{ fontSize: '0.68rem' }}>#{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
};

const KnowledgeBase = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [items, setItems] = useState(MOCK_KNOWLEDGE_BASE);

  const categories = ['all', ...Object.keys(CATEGORY_CONFIG)];

  useEffect(() => {
    if (activeCategory === 'all') {
      setItems(MOCK_KNOWLEDGE_BASE);
    } else {
      setItems(getByCategory(activeCategory));
    }
    setSearchResults([]);
    setSearchQuery('');
  }, [activeCategory]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    try {
      const results = await searchKnowledge(searchQuery, 6);
      setSearchResults(results);
    } finally {
      setIsSearching(false);
    }
  };

  const displayItems = searchResults.length > 0 ? searchResults : items;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
          <span className="badge badge-green">📦 Qdrant Vector DB</span>
          <span className="badge badge-blue">{MOCK_KNOWLEDGE_BASE.length} Documents</span>
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '8px' }}>
          Accessibility <span className="gradient-text">Knowledge Base</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Semantic vector search powered by Qdrant — Find the right government scheme, helpline or resource instantly.
        </p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        <input
          className="input-field"
          placeholder="🔍 Search: disability benefits, senior pension, women helpline..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
          {isSearching ? <div className="spinner" /> : 'Search'}
        </button>
        {searchResults.length > 0 && (
          <button type="button" className="btn-secondary"
            onClick={() => { setSearchResults([]); setSearchQuery(''); }}>
            Clear
          </button>
        )}
      </form>

      {/* Category Filters */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {categories.map(cat => {
          const cfg = CATEGORY_CONFIG[cat] || { label: 'All', icon: '🌐', color: '#94a3b8' };
          return (
            <button key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: '100px',
                border: `1px solid ${activeCategory === cat ? cfg.color : 'var(--border)'}`,
                background: activeCategory === cat ? `${cfg.color}15` : 'transparent',
                color: activeCategory === cat ? cfg.color : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.83rem',
                fontWeight: 500,
                fontFamily: "'Inter', sans-serif",
                transition: 'all 0.2s',
                display: 'flex', gap: '6px', alignItems: 'center',
              }}>
              {cat === 'all' ? '🌐' : cfg.icon}
              {cat === 'all' ? 'All' : cfg.label}
              <span style={{
                background: activeCategory === cat ? cfg.color : 'rgba(255,255,255,0.1)',
                color: activeCategory === cat ? 'white' : 'var(--text-muted)',
                borderRadius: '100px',
                padding: '1px 7px',
                fontSize: '0.72rem',
                fontWeight: 700,
              }}>
                {cat === 'all' ? MOCK_KNOWLEDGE_BASE.length : getByCategory(cat).length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results count */}
      {searchResults.length > 0 && (
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Found <strong style={{ color: '#60a5fa' }}>{searchResults.length}</strong> results for "{searchQuery}"
          </span>
        </div>
      )}

      {/* Knowledge Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '16px' }}>
        {displayItems.map(item => (
          <KnowledgeCard
            key={item.id}
            item={item}
            expanded={expandedId === item.id}
            onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
          />
        ))}
      </div>

      {displayItems.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
          <p>No results found. Try different search terms.</p>
        </div>
      )}
    </div>
  );
};

export default KnowledgeBase;
