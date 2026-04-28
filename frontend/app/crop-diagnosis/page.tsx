'use client';

import { useState, useCallback, useEffect } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';
import toast from 'react-hot-toast';
import { supabase, isDemoMode } from '@/lib/supabase';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

type Diagnosis = {
  name: string;
  hindi: string;
  crop: string;
  confidence: number;
  cause: string;
  symptoms: string;
  severity: 'high' | 'medium' | 'low';
  treatment: string[];
  prevention: string;
  organicOption: string;
  scheme: string;
  analyzedAt: string;
};

const TIPS = [
  { icon: '☀️', tip: 'Take in good natural light — avoid shadows and harsh flash.' },
  { icon: '🎯', tip: 'Focus on the affected area: leaves, stems, or fruits.' },
  { icon: '🖼️', tip: 'Include both healthy and diseased parts for comparison.' },
  { icon: '📷', tip: 'Avoid blurry or very dark photos.' },
];

export default function CropDiagnosisPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  // Fetch logged in user
  useEffect(() => {
    if (isDemoMode) {
      try {
        const stored = localStorage.getItem('krishiai_demo_user');
        if (stored) setUserId(JSON.parse(stored).id || 'demo-user');
      } catch { /* ignore */ }
    } else {
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) setUserId(data.user.id);
      });
    }
  }, []);


  const handleFile = (f: File) => {
    setFile(f);
    setDiagnosis(null);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(f);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) handleFile(f);
    else toast.error('Please drop an image file');
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const analyzeImage = async () => {
    if (!file) return toast.error('Please upload a crop image first');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      if (userId) formData.append('userId', userId);

      const res = await fetch(`${API_URL}/api/image/analyze`, {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Analysis failed');
      const data = await res.json();
      setDiagnosis(data.diagnosis);
      toast.success('Analysis complete! 🔬');
    } catch {
      toast.error('Could not analyze image. Make sure backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setDiagnosis(null);
  };

  /* ── Severity helper ── */
  const severityStyle = (s: string) => {
    if (s === 'high')   return { bg: 'rgba(239,68,68,0.1)',  color: '#f87171', border: 'rgba(239,68,68,0.25)',  label: '🔴 HIGH Severity' };
    if (s === 'medium') return { bg: 'rgba(245,158,11,0.1)', color: '#fbbf24', border: 'rgba(245,158,11,0.25)', label: '🟡 MEDIUM Severity' };
    return               { bg: 'rgba(34,197,94,0.1)',  color: '#4ade80', border: 'rgba(34,197,94,0.25)',  label: '🟢 LOW Severity' };
  };

  const sectionLabel: React.CSSProperties = {
    fontSize: '0.75rem', fontWeight: 700, color: '#3d5244',
    textTransform: 'uppercase', letterSpacing: '0.08em',
    marginBottom: '0.5rem',
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: '2.5rem', paddingBottom: '4rem', paddingInline: '1.25rem' }}>
      <div style={{ maxWidth: '64rem', marginInline: 'auto' }}>

        {/* ── Page Header ──────────────────────────────────────────── */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span
            className="badge-green"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', marginBottom: '1rem' }}
          >
            🔬 AI Disease Detection
          </span>
          <h1
            className="font-display animate-slide-up"
            style={{
              fontSize: 'clamp(2rem, 6vw, 3rem)',
              fontWeight: 900, color: '#eef4f0',
              lineHeight: 1.1, marginBottom: '0.875rem',
            }}
          >
            Crop <span className="gradient-text">Disease Detector</span>
          </h1>
          <p style={{ color: '#6b7d72', fontSize: '1rem', maxWidth: '32rem', marginInline: 'auto', lineHeight: 1.6 }}>
            Upload a photo of your crop to instantly detect diseases and get actionable treatment advice.
          </p>
        </div>

        {/* ── Two-column layout ─────────────────────────────────────── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(20rem, 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}>

          {/* ── LEFT: Upload ───────────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              style={{
                position: 'relative',
                borderRadius: '1.25rem',
                border: `2px dashed ${dragOver ? '#4ade80' : preview ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.1)'}`,
                background: dragOver
                  ? 'rgba(34,197,94,0.06)'
                  : preview
                  ? 'transparent'
                  : 'var(--surface-2)',
                minHeight: '16rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                transition: 'border-color 0.2s ease, background 0.2s ease',
                cursor: preview ? 'default' : 'pointer',
              }}
            >
              {preview ? (
                <div style={{ position: 'relative', width: '100%' }}>
                  <img
                    src={preview}
                    alt="Crop preview"
                    style={{ width: '100%', maxHeight: '16rem', objectFit: 'cover', display: 'block', borderRadius: '1.125rem' }}
                  />
                  {/* Remove button */}
                  <button
                    onClick={reset}
                    id="remove-image-btn"
                    style={{
                      position: 'absolute', top: '0.625rem', right: '0.625rem',
                      width: '2rem', height: '2rem', borderRadius: '50%',
                      background: 'rgba(239,68,68,0.85)', border: 'none',
                      color: '#fff', cursor: 'pointer', fontSize: '0.875rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      backdropFilter: 'blur(4px)',
                    }}
                  >
                    ✕
                  </button>
                  {/* Filename chip */}
                  <div style={{
                    position: 'absolute', bottom: '0.625rem', left: '0.625rem',
                    padding: '0.25rem 0.625rem', borderRadius: '0.375rem',
                    background: 'rgba(8,13,10,0.85)', backdropFilter: 'blur(8px)',
                    fontSize: '0.75rem', color: '#9db8a4',
                    maxWidth: 'calc(100% - 3rem)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {file?.name}
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '0.875rem' }}>📸</div>
                  <p style={{ color: '#eef4f0', fontWeight: 600, fontSize: '0.9375rem', marginBottom: '0.375rem' }}>
                    {dragOver ? 'Drop it here!' : 'Drop your crop photo here'}
                  </p>
                  <p style={{ color: '#6b7d72', fontSize: '0.875rem', marginBottom: '1rem' }}>or click to browse</p>
                  <p style={{ color: '#3d5244', fontSize: '0.75rem' }}>Supports JPG, PNG, WEBP · Max 10 MB</p>
                </div>
              )}

              {/* Hidden file input for click-to-browse */}
              {!preview && (
                <input
                  id="image-upload"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileInput}
                  style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
                />
              )}
            </div>

            {/* Action button */}
            {file && !diagnosis ? (
              <button
                id="analyze-btn"
                onClick={analyzeImage}
                disabled={loading}
                className="btn-primary"
                style={{ width: '100%', padding: '0.875rem' }}
              >
                {loading ? (
                  <>
                    <span style={{
                      width: '1rem', height: '1rem', flexShrink: 0,
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff', borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite', display: 'block',
                    }} />
                    Analyzing image...
                  </>
                ) : '🔬 Analyze Crop Image'}
              </button>
            ) : !file ? (
              <>
                <input
                  id="image-upload-btn"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileInput}
                  style={{ display: 'none' }}
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('image-upload-btn')?.click()}
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.875rem' }}
                >
                  📷 Upload Crop Photo
                </button>
              </>
            ) : null}

            {/* Tips card */}
            <div style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: '1rem', padding: '1.125rem',
            }}>
              <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#c7d9cb', marginBottom: '0.875rem' }}>
                📌 Tips for Better Results
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', listStyle: 'none' }}>
                {TIPS.map((t, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                    <span style={{ fontSize: '1rem', flexShrink: 0 }}>{t.icon}</span>
                    <span style={{ fontSize: '0.8125rem', color: '#6b7d72', lineHeight: 1.5 }}>{t.tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── RIGHT: Results ─────────────────────────────────────── */}
          <div>
            {/* Loading state */}
            {loading && (
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: '20rem',
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                borderRadius: '1.25rem',
              }}>
                <div style={{ textAlign: 'center' }}>
                  <LoadingSpinner size="lg" text="Analyzing your crop..." />
                  <p style={{ fontSize: '0.8rem', color: '#3d5244', marginTop: '1rem' }}>
                    Detecting diseases, pests, and deficiencies…
                  </p>
                </div>
              </div>
            )}

            {/* Empty state */}
            {!loading && !diagnosis && (
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                minHeight: '20rem',
                background: 'var(--surface-2)',
                border: '2px dashed rgba(255,255,255,0.07)',
                borderRadius: '1.25rem',
              }}>
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '0.875rem', opacity: 0.35 }}>🌿</div>
                  <p style={{ color: '#6b7d72', fontWeight: 600, marginBottom: '0.375rem' }}>No Analysis Yet</p>
                  <p style={{ color: '#3d5244', fontSize: '0.875rem', lineHeight: 1.6 }}>
                    Upload a crop photo and click<br />"Analyze Crop Image" to detect diseases
                  </p>
                </div>
              </div>
            )}

            {/* Diagnosis result */}
            {diagnosis && !loading && (
              <div
                id="diagnosis-result"
                className="animate-slide-up"
                style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}
              >
                {/* Disease card */}
                <div className="glass-card" style={{ padding: '1.375rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h2 style={{ fontSize: '1.1875rem', fontWeight: 700, color: '#eef4f0', marginBottom: '0.25rem' }}>
                        {diagnosis.name}
                      </h2>
                      <p style={{ fontSize: '0.875rem', color: '#6b7d72' }}>
                        {diagnosis.hindi} &bull; {diagnosis.crop}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div className="gradient-text font-display" style={{ fontSize: '1.75rem', fontWeight: 900, lineHeight: 1 }}>
                        {diagnosis.confidence}%
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7d72' }}>confidence</div>
                    </div>
                  </div>

                  {/* Confidence bar */}
                  <div style={{
                    height: '6px', background: 'rgba(255,255,255,0.07)',
                    borderRadius: '3px', overflow: 'hidden', marginBottom: '0.875rem',
                  }}>
                    <div style={{
                      height: '100%', borderRadius: '3px',
                      background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                      width: `${diagnosis.confidence}%`,
                      transition: 'width 1s ease',
                    }} />
                  </div>

                  {/* Severity badge */}
                  {(() => {
                    const s = severityStyle(diagnosis.severity);
                    return (
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.875rem',
                        borderRadius: '0.5rem', fontSize: '0.8125rem', fontWeight: 600,
                        background: s.bg, color: s.color,
                        border: `1px solid ${s.border}`,
                      }}>
                        {s.label}
                      </span>
                    );
                  })()}
                </div>

                {/* Cause & Symptoms */}
                <div style={{
                  background: 'var(--surface-2)', border: '1px solid var(--border)',
                  borderRadius: '1rem', padding: '1.125rem',
                  display: 'flex', flexDirection: 'column', gap: '0.875rem',
                }}>
                  <div>
                    <p style={sectionLabel}>Cause</p>
                    <p style={{ fontSize: '0.9rem', color: '#9db8a4', lineHeight: 1.65 }}>{diagnosis.cause}</p>
                  </div>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.875rem' }}>
                    <p style={sectionLabel}>Symptoms</p>
                    <p style={{ fontSize: '0.9rem', color: '#9db8a4', lineHeight: 1.65 }}>{diagnosis.symptoms}</p>
                  </div>
                </div>

                {/* Treatment */}
                <div style={{
                  background: 'var(--surface-2)', border: '1px solid var(--border)',
                  borderRadius: '1rem', padding: '1.125rem',
                }}>
                  <p style={sectionLabel}>💊 Chemical Treatment</p>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none' }}>
                    {diagnosis.treatment.map((t, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.875rem', color: '#9db8a4' }}>
                        <span style={{ color: '#22c55e', flexShrink: 0, marginTop: '2px' }}>✓</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Organic option */}
                <div style={{
                  background: 'rgba(34,197,94,0.05)',
                  border: '1px solid rgba(34,197,94,0.18)',
                  borderRadius: '1rem', padding: '1.125rem',
                }}>
                  <p style={{ ...sectionLabel, color: '#22c55e' }}>🌿 Organic Option</p>
                  <p style={{ fontSize: '0.9rem', color: '#9db8a4', lineHeight: 1.65 }}>{diagnosis.organicOption}</p>
                </div>

                {/* Govt scheme */}
                <div style={{
                  background: 'rgba(99,102,241,0.05)',
                  border: '1px solid rgba(99,102,241,0.18)',
                  borderRadius: '1rem', padding: '1.125rem',
                }}>
                  <p style={{ ...sectionLabel, color: '#818cf8' }}>🏛️ Government Support</p>
                  <p style={{ fontSize: '0.9rem', color: '#9db8a4', lineHeight: 1.65 }}>{diagnosis.scheme}</p>
                </div>

                {/* Reset */}
                <button
                  onClick={reset}
                  className="btn-secondary"
                  style={{ width: '100%', padding: '0.8125rem' }}
                >
                  🔄 Analyze Another Image
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
