'use client';

import { useState, useEffect } from 'react';
import SchemeCard from '@/components/SchemeCard';
import LoadingSpinner from '@/components/LoadingSpinner';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const CATEGORIES = [
  { id: 'all', label: 'All Schemes', icon: '📋' },
  { id: 'income', label: 'Income', icon: '💰' },
  { id: 'insurance', label: 'Insurance', icon: '🛡️' },
  { id: 'credit', label: 'Credit', icon: '💳' },
  { id: 'irrigation', label: 'Irrigation', icon: '💧' },
  { id: 'energy', label: 'Energy', icon: '☀️' },
  { id: 'technology', label: 'Technology', icon: '🔬' },
  { id: 'organic', label: 'Organic', icon: '🌿' },
  { id: 'market', label: 'Market', icon: '🏪' },
  { id: 'horticulture', label: 'Horticulture', icon: '🍎' },
];

type Scheme = {
  id: number;
  name: string;
  fullName: string;
  hindi: string;
  category: string;
  benefit: string;
  description: string;
  eligibility: string;
  documents: string[];
  howToApply: string;
  link: string;
  ministry: string;
  launchYear: number;
  color: string;
  icon: string;
};

export default function SchemesPage() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [filtered, setFiltered] = useState<Scheme[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Scheme | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/api/schemes`)
      .then(r => r.json())
      .then(data => {
        setSchemes(data.schemes || []);
        setFiltered(data.schemes || []);
      })
      .catch(() => { setSchemes([]); setFiltered([]); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...schemes];
    if (category !== 'all') result = result.filter(s => s.category === category);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.fullName.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [search, category, schemes]);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '2.5rem', paddingBottom: '4rem', paddingInline: '1.25rem' }}>
      <div style={{ maxWidth: '72rem', marginInline: 'auto' }}>

        {/* ── Header ──────────────────────────────────────────────── */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="badge-green" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', marginBottom: '1rem' }}>
            🏛️ Government Support
          </span>
          <h1
            className="font-display animate-slide-up"
            style={{
              fontSize: 'clamp(2rem, 6vw, 3.25rem)',
              fontWeight: 900, color: '#eef4f0',
              lineHeight: 1.1, marginBottom: '0.875rem',
            }}
          >
            Agricultural <span className="gradient-text">Schemes</span>
          </h1>
          <p style={{ color: '#6b7d72', fontSize: '1rem', maxWidth: '32rem', marginInline: 'auto' }}>
            Discover 12+ government schemes designed to support and empower Indian farmers.
          </p>
        </div>

        {/* ── Search ──────────────────────────────────────────────── */}
        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <span style={{
            position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
            fontSize: '1rem', color: '#3d5244', pointerEvents: 'none',
          }}>🔍</span>
          <input
            id="schemes-search"
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search schemes by name, benefit, or category..."
            className="input-field"
            style={{ paddingLeft: '2.75rem', paddingRight: search ? '2.75rem' : '1rem' }}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              style={{
                position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)',
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: '#6b7d72', fontSize: '0.875rem', display: 'flex',
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Category Filter ──────────────────────────────────────── */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              id={`cat-${cat.id}`}
              onClick={() => setCategory(cat.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.375rem',
                padding: '0.4375rem 0.875rem', borderRadius: '9999px',
                fontSize: '0.8125rem', fontWeight: 500, cursor: 'pointer',
                fontFamily: 'inherit', transition: 'all 0.15s ease',
                background: category === cat.id
                  ? 'linear-gradient(135deg, #16a34a, #22c55e)'
                  : 'var(--surface-2)',
                color: category === cat.id ? '#fff' : '#6b7d72',
                boxShadow: category === cat.id ? '0 4px 12px rgba(34,197,94,0.25)' : 'none',
                border: category === cat.id ? 'none' : '1px solid var(--border)',
              } as React.CSSProperties}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* ── Results count ────────────────────────────────────────── */}
        {!loading && (
          <p style={{ fontSize: '0.8125rem', color: '#3d5244', marginBottom: '1.25rem' }}>
            Showing {filtered.length} scheme{filtered.length !== 1 ? 's' : ''}
            {search && ` for "${search}"`}
            {category !== 'all' && ` in ${CATEGORIES.find(c => c.id === category)?.label}`}
          </p>
        )}

        {/* ── Grid ─────────────────────────────────────────────────── */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', paddingBlock: '5rem' }}>
            <LoadingSpinner size="lg" text="Loading government schemes..." />
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', paddingBlock: '5rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <p style={{ color: '#c7d9cb', fontWeight: 500, marginBottom: '0.5rem' }}>No schemes found</p>
            <p style={{ color: '#3d5244', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Try different search terms or clear the filter
            </p>
            <button
              onClick={() => { setSearch(''); setCategory('all'); }}
              className="btn-secondary"
              style={{ fontSize: '0.875rem' }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(18rem, 1fr))',
            gap: '1rem',
          }}>
            {filtered.map(scheme => (
              <SchemeCard key={scheme.id} scheme={scheme} onClick={() => setSelected(scheme)} />
            ))}
          </div>
        )}
      </div>

      {/* ── Detail Modal ─────────────────────────────────────────── */}
      {selected && (
        <div
          className="modal-backdrop animate-fade-in"
          onClick={e => e.target === e.currentTarget && setSelected(null)}
        >
          <div
            id="scheme-modal"
            className="animate-slide-up"
            style={{
              background: 'var(--surface-1)',
              border: '1px solid var(--border-g)',
              borderRadius: '1.25rem',
              maxWidth: '32rem', width: '100%',
              maxHeight: '88vh', overflowY: 'auto',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
            }}
          >
            {/* Sticky header */}
            <div style={{
              position: 'sticky', top: 0,
              background: 'rgba(14,21,18,0.97)',
              backdropFilter: 'blur(16px)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              padding: '1.25rem 1.375rem',
              display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.875rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '3rem', height: '3rem', borderRadius: '0.75rem', flexShrink: 0,
                  background: selected.color + '22', border: `1px solid ${selected.color}38`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.375rem',
                }}>
                  {selected.icon}
                </div>
                <div>
                  <h2 style={{ fontWeight: 700, color: '#eef4f0', fontSize: '1rem', lineHeight: 1.3 }}>{selected.name}</h2>
                  <p style={{ fontSize: '0.8rem', color: '#6b7d72', marginTop: '0.125rem' }}>{selected.fullName}</p>
                </div>
              </div>
              <button
                id="close-modal-btn"
                onClick={() => setSelected(null)}
                style={{
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '0.5rem', color: '#6b7d72', cursor: 'pointer', flexShrink: 0,
                  width: '2rem', height: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.875rem', transition: 'all 0.15s ease',
                }}
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '1.375rem', display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{
                  fontSize: '0.8125rem', fontWeight: 600, padding: '0.3rem 0.875rem', borderRadius: '0.5rem',
                  background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)',
                }}>
                  💰 {selected.benefit}
                </span>
                <span style={{
                  fontSize: '0.8125rem', padding: '0.3rem 0.875rem', borderRadius: '0.5rem',
                  background: 'var(--surface-2)', color: '#6b7d72', textTransform: 'capitalize',
                }}>
                  {selected.category}
                </span>
                <span style={{
                  fontSize: '0.8125rem', padding: '0.3rem 0.875rem', borderRadius: '0.5rem',
                  background: 'var(--surface-2)', color: '#6b7d72',
                }}>
                  Since {selected.launchYear}
                </span>
              </div>

              {/* About */}
              <div>
                <p style={{ fontSize: '0.75rem', color: '#3d5244', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '0.5rem' }}>About</p>
                <p style={{ fontSize: '0.9rem', color: '#9db8a4', lineHeight: 1.7 }}>{selected.description}</p>
              </div>

              {/* Eligibility */}
              <div>
                <p style={{ fontSize: '0.75rem', color: '#3d5244', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '0.5rem' }}>Eligibility</p>
                <p style={{ fontSize: '0.9rem', color: '#9db8a4', lineHeight: 1.7 }}>{selected.eligibility}</p>
              </div>

              {/* Documents */}
              <div>
                <p style={{ fontSize: '0.75rem', color: '#3d5244', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '0.5rem' }}>Documents Needed</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', listStyle: 'none' }}>
                  {selected.documents.map((doc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.875rem', color: '#9db8a4' }}>
                      <span style={{ color: '#4ade80', flexShrink: 0 }}>📄</span> {doc}
                    </li>
                  ))}
                </ul>
              </div>

              {/* How to apply */}
              <div>
                <p style={{ fontSize: '0.75rem', color: '#3d5244', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '0.5rem' }}>How to Apply</p>
                <p style={{ fontSize: '0.9rem', color: '#9db8a4', lineHeight: 1.7 }}>{selected.howToApply}</p>
              </div>

              {/* CTA */}
              <div style={{ paddingTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ width: '100%', fontSize: '0.9375rem', padding: '0.8125rem' }}
                >
                  🔗 Apply / Learn More
                </a>
                <p style={{ fontSize: '0.8rem', textAlign: 'center', color: '#3d5244' }}>{selected.ministry}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
