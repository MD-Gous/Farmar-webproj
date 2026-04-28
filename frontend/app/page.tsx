'use client';

import Link from 'next/link';

const features = [
  {
    icon: '🤖',
    title: 'AI Expert Chat',
    description: 'Get instant answers to any farming question from our AI advisor. Trained on agricultural knowledge, available 24/7 in your language.',
    color: '#22c55e',
  },
  {
    icon: '🔬',
    title: 'Crop Disease Detection',
    description: 'Upload a photo of your crop to instantly detect diseases, pests, and deficiencies — with actionable treatment recommendations.',
    color: '#10b981',
  },
  {
    icon: '🎙️',
    title: 'Voice Support',
    description: 'Speak your question in Hindi, Kannada, or English. Designed for farmers who prefer voice over typing.',
    color: '#34d399',
  },
  {
    icon: '📋',
    title: 'Government Schemes',
    description: 'Discover 12+ active schemes like PM-KISAN, PMFBY, KCC. Eligibility, benefits, and step-by-step application guidance.',
    color: '#4ade80',
  },
  {
    icon: '🌐',
    title: 'Multilingual',
    description: 'Available in English, Hindi, and Kannada — breaking language barriers for every Indian farmer.',
    color: '#6ee7b7',
  },
  {
    icon: '📱',
    title: 'Mobile-First Design',
    description: 'Optimised for smartphones. Works smoothly even on basic Android phones in low-bandwidth areas.',
    color: '#a7f3d0',
  },
];

const stats = [
  { value: '12+', label: 'Govt. Schemes', icon: '🏛️' },
  { value: '3',   label: 'Languages',     icon: '🌐' },
  { value: '24/7', label: 'AI Available', icon: '🤖' },
  { value: '100%', label: 'Free to Use',  icon: '💚' },
];

const steps = [
  { step: '01', icon: '📸', title: 'Describe or Show',  desc: 'Type your question, use voice, or upload a photo of your crop problem' },
  { step: '02', icon: '🧠', title: 'AI Analyzes',       desc: 'Our AI processes your input using agricultural knowledge built for Indian farmers' },
  { step: '03', icon: '✅', title: 'Get Solutions',     desc: 'Receive practical advice, treatment plans, and relevant government scheme suggestions' },
];

const cropEmojis = ['🌾', '🌽', '🍅', '🥕', '🌿', '🍃', '🪴', '🌱'];

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh' }}>

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="hero-grid"
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          paddingTop: '5rem',
          paddingBottom: '2rem',
          paddingInline: '1.5rem',
        }}
      >
        {/* Floating emojis */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {cropEmojis.map((emoji, i) => (
            <div
              key={i}
              className="animate-float"
              style={{
                position: 'absolute',
                fontSize: '1.5rem',
                opacity: 0.15,
                userSelect: 'none',
                left: `${8 + (i * 11) % 84}%`,
                top: `${12 + (i * 13) % 72}%`,
                animationDelay: `${i * 0.9}s`,
                animationDuration: `${7 + i * 0.6}s`,
              }}
            >
              {emoji}
            </div>
          ))}
        </div>

        {/* Glow orbs */}
        <div style={{
          position: 'absolute', top: '20%', left: '15%',
          width: '32rem', height: '32rem',
          background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', right: '10%',
          width: '24rem', height: '24rem',
          background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '56rem', width: '100%' }}>

          {/* Badge */}
          <div
            className="animate-slide-up badge-green"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              marginBottom: '2rem',
            }}
          >
            <span style={{
              width: '0.5rem', height: '0.5rem', borderRadius: '50%',
              background: '#22c55e', animation: 'pulse 2s ease-in-out infinite',
              display: 'inline-block',
            }} />
            AI-Powered • Multilingual • Free
          </div>

          {/* Heading */}
          <h1
            className="animate-slide-up font-display"
            style={{
              fontSize: 'clamp(2.75rem, 8vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.08,
              marginBottom: '1.5rem',
              color: '#eef4f0',
              animationDelay: '0.1s',
              opacity: 0,
            }}
          >
            Your Digital{' '}
            <span className="gradient-text" style={{ display: 'block' }}>Krishi Officer</span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-slide-up"
            style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              color: '#6b7d72',
              maxWidth: '38rem',
              margin: '0 auto 2.5rem',
              lineHeight: 1.75,
              animationDelay: '0.2s',
              opacity: 0,
            }}
          >
            AI-powered agricultural guidance available{' '}
            <strong style={{ color: '#c7d9cb' }}>24/7 in your language</strong>.{' '}
            Disease detection, expert advice, and government scheme information — all in one place.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-slide-up"
            style={{
              display: 'flex', flexWrap: 'wrap', gap: '0.875rem', justifyContent: 'center',
              marginBottom: '3rem', animationDelay: '0.3s', opacity: 0,
            }}
          >
            <Link href="/chat" className="btn-primary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>
              🤖 Start Asking AI
            </Link>
            <Link href="/schemes" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2rem' }}>
              📋 Explore Schemes
            </Link>
          </div>

          {/* Trust */}
          <div
            className="animate-slide-up"
            style={{
              display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem',
              animationDelay: '0.4s', opacity: 0,
            }}
          >
            {['✅ No registration required', '✅ Works offline-friendly', '✅ Hindi & Kannada supported'].map(t => (
              <span key={t} style={{ fontSize: '0.875rem', color: '#6b7d72' }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          color: '#3d5244',
        }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>Scroll to explore</span>
          <div style={{
            width: '1.25rem', height: '2rem', border: '1.5px solid #1c2b21',
            borderRadius: '0.625rem', display: 'flex', alignItems: 'flex-start',
            justifyContent: 'center', padding: '0.25rem',
          }}>
            <div style={{
              width: '3px', height: '0.5rem', background: '#22c55e',
              borderRadius: '1px', animation: 'bounce 1s ease-in-out infinite',
            }} />
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section className="section-sm">
        <div className="container-md">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))',
            gap: '1rem',
          }}>
            {stats.map((stat, i) => (
              <div key={i} className="stat-card">
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                <div className="gradient-text font-display" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '0.8125rem', color: '#6b7d72', marginTop: '0.25rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" style={{ maxWidth: '48rem', margin: '0 auto' }} />

      {/* ── FEATURES ──────────────────────────────────────────────── */}
      <section className="section">
        <div className="container-max">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#22c55e', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              What We Offer
            </p>
            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: '#eef4f0', lineHeight: 1.15 }}>
              Everything a Farmer <span className="gradient-text">Needs</span>
            </h2>
            <p style={{ color: '#6b7d72', fontSize: '1rem', marginTop: '0.875rem', maxWidth: '32rem', marginInline: 'auto' }}>
              From crop disease diagnosis to government subsidies — we've got you covered.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(17rem, 1fr))',
            gap: '1.25rem',
          }}>
            {features.map((feat, i) => (
              <div
                key={i}
                className="feature-card"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Glow */}
                <div
                  className="card-glow"
                  style={{ background: `radial-gradient(circle at 30% 10%, ${feat.color}18, transparent 65%)` }}
                />

                {/* Icon */}
                <div style={{
                  width: '3.25rem', height: '3.25rem', borderRadius: '0.875rem',
                  background: feat.color + '18',
                  border: `1px solid ${feat.color}35`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', marginBottom: '1.125rem',
                  boxShadow: `0 4px 12px ${feat.color}18`,
                }}>
                  {feat.icon}
                </div>

                <h3 style={{
                  fontSize: '1rem', fontWeight: 700, color: '#eef4f0',
                  marginBottom: '0.5rem', transition: 'color 0.2s ease',
                }}
                  className="feature-title"
                >{feat.title}</h3>

                <p style={{ fontSize: '0.9rem', color: '#6b7d72', lineHeight: 1.65 }}>{feat.description}</p>

                <style>{`.feature-card:hover .feature-title { color: #4ade80; }`}</style>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" style={{ maxWidth: '48rem', margin: '0 auto' }} />

      {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className="section" style={{ background: 'rgba(14,21,18,0.5)' }}>
        <div className="container-md">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#22c55e', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              Simple Process
            </p>
            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, color: '#eef4f0', lineHeight: 1.15 }}>
              How It <span className="gradient-text">Works</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
            gap: '2rem',
          }}>
            {steps.map((step, i) => (
              <div key={i} style={{ position: 'relative', textAlign: 'center' }}>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="step-connector" />
                )}

                {/* Icon circle */}
                <div
                  className="animate-pulse-glow"
                  style={{
                    width: '4rem', height: '4rem', borderRadius: '1rem',
                    background: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,185,129,0.08))',
                    border: '1px solid rgba(34,197,94,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.625rem', margin: '0 auto 1.125rem',
                  }}
                >
                  {step.icon}
                </div>

                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22c55e', marginBottom: '0.375rem', letterSpacing: '0.1em' }}>
                  STEP {step.step}
                </div>

                <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#eef4f0', marginBottom: '0.5rem' }}>
                  {step.title}
                </h3>

                <p style={{ fontSize: '0.875rem', color: '#6b7d72', lineHeight: 1.65 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" style={{ maxWidth: '48rem', margin: '0 auto' }} />

      {/* ── CTA BANNER ────────────────────────────────────────────── */}
      <section className="section">
        <div className="container-md">
          <div style={{
            position: 'relative', borderRadius: '1.75rem', overflow: 'hidden',
            border: '1px solid rgba(34,197,94,0.2)',
          }}>
            {/* BG layers */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(22,101,52,0.6) 0%, rgba(14,21,18,0.95) 100%)',
            }} />
            <div className="hero-grid" style={{ position: 'absolute', inset: 0, opacity: 0.25 }} />
            {/* Glow */}
            <div style={{
              position: 'absolute', top: '-4rem', right: '-4rem',
              width: '20rem', height: '20rem',
              background: 'radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)',
              borderRadius: '50%',
            }} />

            <div style={{
              position: 'relative', padding: 'clamp(2.5rem, 6vw, 4rem)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌾</div>
              <h2 className="font-display" style={{
                fontSize: 'clamp(1.75rem, 4.5vw, 2.5rem)',
                fontWeight: 900, color: '#eef4f0', marginBottom: '1rem', lineHeight: 1.2,
              }}>
                Ready to Transform Your Farm?
              </h2>
              <p style={{
                color: '#9db8a4', marginBottom: '2.25rem',
                fontSize: '1rem', maxWidth: '30rem', marginInline: 'auto', lineHeight: 1.7,
              }}>
                Join thousands of farmers getting smarter with AI-powered guidance. It's free, it's fast, it's in your language.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem', justifyContent: 'center' }}>
                <Link href="/auth/signup" className="btn-primary" id="cta-signup-btn" style={{ fontSize: '1rem', padding: '0.875rem 2.25rem' }}>
                  🚀 Get Started Free
                </Link>
                <Link href="/crop-diagnosis" className="btn-secondary" style={{ fontSize: '1rem', padding: '0.875rem 2.25rem' }}>
                  🔬 Try Disease Detector
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '3rem', paddingBottom: '2rem', paddingInline: '1.5rem' }}>
        <div className="container-max">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))',
            gap: '2rem',
            marginBottom: '2.5rem',
          }}>
            {/* Brand */}
            <div style={{ gridColumn: 'span 1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.25rem' }}>🌾</span>
                <span className="font-display" style={{ fontWeight: 800, fontSize: '1.0625rem', color: '#fff' }}>
                  Krishi<span style={{ color: '#4ade80' }}>AI</span>
                </span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: '#3d5244', lineHeight: 1.7 }}>
                Your Digital Krishi Officer — AI guidance for every Indian farmer.
              </p>
            </div>

            {/* Features */}
            <div>
              <h4 style={{ fontWeight: 600, color: '#c7d9cb', marginBottom: '0.875rem', fontSize: '0.875rem' }}>Features</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[{ href: '/chat', l: 'AI Chat' }, { href: '/crop-diagnosis', l: 'Disease Detector' }, { href: '/schemes', l: 'Govt. Schemes' }].map(({ href, l }) => (
                  <li key={href}><Link href={href} style={{ fontSize: '0.875rem', color: '#6b7d72', textDecoration: 'none', transition: 'color 0.15s ease' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#4ade80'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#6b7d72'}
                  >{l}</Link></li>
                ))}
              </ul>
            </div>

            {/* Account */}
            <div>
              <h4 style={{ fontWeight: 600, color: '#c7d9cb', marginBottom: '0.875rem', fontSize: '0.875rem' }}>Account</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[{ href: '/auth/login', l: 'Login' }, { href: '/auth/signup', l: 'Sign Up' }, { href: '/dashboard', l: 'Dashboard' }].map(({ href, l }) => (
                  <li key={href}><Link href={href} style={{ fontSize: '0.875rem', color: '#6b7d72', textDecoration: 'none', transition: 'color 0.15s ease' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#4ade80'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#6b7d72'}
                  >{l}</Link></li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div>
              <h4 style={{ fontWeight: 600, color: '#c7d9cb', marginBottom: '0.875rem', fontSize: '0.875rem' }}>Languages</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {['🇬🇧 English', '🇮🇳 हिंदी', '🇮🇳 ಕನ್ನಡ'].map(l => (
                  <li key={l} style={{ fontSize: '0.875rem', color: '#6b7d72' }}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{
            paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)',
            display: 'flex', flexWrap: 'wrap', alignItems: 'center',
            justifyContent: 'space-between', gap: '0.75rem',
          }}>
            <p style={{ fontSize: '0.8rem', color: '#3d5244' }}>
              © 2025 KrishiAI – Digital Krishi Officer. Built for Indian Farmers 🇮🇳
            </p>
            <p style={{ fontSize: '0.8rem', color: '#3d5244' }}>
              Powered by AI • Not a substitute for professional agricultural advice
            </p>
          </div>
        </div>
      </footer>

      {/* Global style helpers for hero animation visibility */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(0.35rem); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        .animate-slide-up { animation-fill-mode: forwards !important; }
      `}</style>
    </div>
  );
}
