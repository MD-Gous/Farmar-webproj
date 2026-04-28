'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { supabase, isDemoMode } from '@/lib/supabase';
import { Language, languages, t } from '@/lib/i18n';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function Navbar({ language, onLanguageChange }: NavbarProps) {
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [authLoaded, setAuthLoaded] = useState(false); // prevents Login/Signup flash
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Detect scroll for backdrop
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auth listener — real Supabase OR demo-mode localStorage
  useEffect(() => {
    if (isDemoMode) {
      // Demo mode: check localStorage for a saved demo session
      try {
        const stored = localStorage.getItem('krishiai_demo_user');
        if (stored) setUser(JSON.parse(stored));
      } catch { /* ignore */ }
      setAuthLoaded(true);
    } else {
      supabase.auth.getUser().then(({ data }) => {
        setUser(data.user ?? null);
        setAuthLoaded(true);
      });
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
        setUser(session?.user ?? null);
        setAuthLoaded(true);
      });
      return () => subscription.unsubscribe();
    }
  }, []);

  // Close lang dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const handleLogout = async () => {
    if (isDemoMode) {
      localStorage.removeItem('krishiai_demo_user');
      setUser(null);
      window.location.href = '/';
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
    window.location.href = '/';
  };

  const navLinks = [
    { href: '/',              label: t('nav.home', language),      icon: '🏠' },
    { href: '/chat',          label: t('nav.chat', language),      icon: '🤖' },
    { href: '/crop-diagnosis',label: t('nav.diagnosis', language), icon: '🔬' },
    { href: '/schemes',       label: t('nav.schemes', language),   icon: '📋' },
    ...(user ? [{ href: '/dashboard', label: t('nav.dashboard', language), icon: '📊' }] : []),
  ];

  const currentLang = languages.find(l => l.code === language);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(8,13,10,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(34,197,94,0.1)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.5)' : 'none',
      }}
    >
      <div style={{ maxWidth: '80rem', marginInline: 'auto', paddingInline: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>

          {/* ── Logo ────────────────────────────────────────────── */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
            <div style={{
              width: '2.25rem', height: '2.25rem', borderRadius: '0.625rem',
              background: 'linear-gradient(135deg, #4ade80, #16a34a)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.125rem', flexShrink: 0,
              boxShadow: '0 4px 12px rgba(34,197,94,0.3)',
              transition: 'transform 0.2s ease',
            }}>
              🌾
            </div>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.125rem', color: '#fff', display: 'none' }}
              className="sm-show">
              Krishi<span style={{ color: '#4ade80' }}>AI</span>
            </span>
          </Link>

          {/* ── Desktop Nav Links ────────────────────────────────── */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.125rem' }}>
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link${pathname === link.href ? ' active' : ''}`}
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>

          {/* ── Right Controls ───────────────────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>

            {/* Language Switcher */}
            <div ref={langRef} style={{ position: 'relative' }}>
              <button
                id="lang-switcher"
                onClick={() => setLangOpen(!langOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.375rem',
                  padding: '0.4375rem 0.75rem', borderRadius: '0.5rem',
                  background: 'transparent', border: '1px solid transparent',
                  color: '#9ca3af', fontSize: '0.875rem', fontWeight: 500,
                  cursor: 'pointer', transition: 'all 0.15s ease',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#9ca3af'; }}
              >
                <span style={{ fontSize: '1rem' }}>{currentLang?.flag}</span>
                <span className="sm-show" style={{ fontSize: '0.8125rem' }}>{currentLang?.nativeName}</span>
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transition: 'transform 0.2s', transform: langOpen ? 'rotate(180deg)' : 'rotate(0)' }}>
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {langOpen && (
                <div
                  className="animate-scale-in"
                  style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 6px)',
                    width: '10rem', background: '#141f18',
                    border: '1px solid rgba(34,197,94,0.15)',
                    borderRadius: '0.75rem', overflow: 'hidden',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
                    zIndex: 100,
                  }}
                >
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => { onLanguageChange(lang.code); setLangOpen(false); }}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: '0.625rem',
                        padding: '0.625rem 1rem', fontSize: '0.875rem', border: 'none',
                        background: language === lang.code ? 'rgba(34,197,94,0.12)' : 'transparent',
                        color: language === lang.code ? '#4ade80' : '#9ca3af',
                        cursor: 'pointer', transition: 'all 0.15s ease', fontFamily: 'inherit',
                        borderLeft: language === lang.code ? '2px solid #22c55e' : '2px solid transparent',
                      }}
                      onMouseEnter={e => { if (language !== lang.code) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}
                      onMouseLeave={e => { if (language !== lang.code) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      <span style={{ fontSize: '1rem' }}>{lang.flag}</span>
                      <span>{lang.nativeName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Buttons - only render after auth is resolved */}
            {authLoaded && (
              user ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '0.375rem',
                    padding: '0.25rem 0.75rem 0.25rem 0.375rem',
                    borderRadius: '9999px',
                    background: 'rgba(34,197,94,0.1)',
                    border: '1px solid rgba(34,197,94,0.2)',
                  }}>
                    <div style={{
                      width: '1.75rem', height: '1.75rem', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.75rem', color: '#fff', fontWeight: 700, flexShrink: 0,
                    }}>
                      {(user?.user_metadata?.name || user?.email || 'U')[0].toUpperCase()}
                    </div>
                    <span className="sm-show" style={{ fontSize: '0.8125rem', color: '#c7d9cb', maxWidth: '8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {user?.user_metadata?.name || user?.email?.split('@')[0] || 'Farmer'}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      padding: '0.375rem 0.75rem', borderRadius: '0.5rem',
                      background: 'rgba(239,68,68,0.08)',
                      border: '1px solid rgba(239,68,68,0.15)',
                      color: '#f87171', fontSize: '0.8125rem', cursor: 'pointer',
                      transition: 'all 0.15s ease', fontFamily: 'inherit',
                      display: 'none',
                    }}
                    className="sm-show"
                  >
                    🚪 {t('nav.logout', language)}
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Link
                    href="/auth/login"
                    className="sm-show"
                    style={{
                      padding: '0.4375rem 0.875rem', borderRadius: '0.5rem',
                      color: '#9ca3af', fontSize: '0.875rem', fontWeight: 500,
                      textDecoration: 'none', transition: 'color 0.15s ease',
                    }}
                  >
                    {t('nav.login', language)}
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="sm-show"
                    style={{
                      padding: '0.4375rem 0.875rem', borderRadius: '0.5rem',
                      background: 'linear-gradient(135deg, #16a34a, #22c55e)',
                      color: '#fff', fontSize: '0.875rem', fontWeight: 600,
                      textDecoration: 'none', transition: 'all 0.15s ease',
                      boxShadow: '0 2px 8px rgba(34,197,94,0.2)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {t('nav.signup', language)}
                  </Link>
                </div>
              )
            )}

            {/* Mobile Hamburger */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              className="mobile-only"
              style={{
                padding: '0.5rem', borderRadius: '0.5rem', background: 'transparent',
                border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af',
                cursor: 'pointer', transition: 'all 0.15s ease', fontSize: '1rem',
                lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '2.25rem', height: '2.25rem',
              }}
              aria-label="Toggle menu"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ───────────────────────────────────────── */}
        {menuOpen && (
          <div
            className="mobile-menu animate-slide-up"
            style={{
              borderTop: '1px solid rgba(34,197,94,0.1)',
              paddingBlock: '0.75rem',
              display: 'flex', flexDirection: 'column', gap: '0.25rem',
            }}
          >
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link${pathname === link.href ? ' active' : ''}`}
                style={{ paddingInline: '1rem', paddingBlock: '0.625rem' }}
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            ))}
            {/* Mobile Login/Signup - only when auth loaded and not logged in */}
            {authLoaded && !user && (
              <div style={{
                display: 'flex', gap: '0.5rem', paddingInline: '0.5rem',
                paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)',
                marginTop: '0.25rem',
              }}>
                <Link
                  href="/auth/login"
                  onClick={() => setMenuOpen(false)}
                  style={{
                    flex: 1, textAlign: 'center', padding: '0.625rem',
                    borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.1)',
                    color: '#9ca3af', fontSize: '0.875rem', fontWeight: 500,
                    textDecoration: 'none', transition: 'all 0.15s ease',
                  }}
                >
                  {t('nav.login', language)}
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setMenuOpen(false)}
                  style={{
                    flex: 1, textAlign: 'center', padding: '0.625rem',
                    borderRadius: '0.5rem',
                    background: 'linear-gradient(135deg, #16a34a, #22c55e)',
                    color: '#fff', fontSize: '0.875rem', fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  {t('nav.signup', language)}
                </Link>
              </div>
            )}
            {user && (
              <button
                onClick={handleLogout}
                style={{
                  marginInline: '0.5rem', marginTop: '0.5rem', padding: '0.625rem',
                  borderRadius: '0.5rem', background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)', color: '#f87171',
                  fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                🚪 {t('nav.logout', language)}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Responsive helper styles */}
      <style>{`
        @media (min-width: 640px) {
          .sm-show { display: flex !important; }
        }
        @media (max-width: 639px) {
          .sm-show { display: none !important; }
        }
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-only, .mobile-menu { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-only { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
