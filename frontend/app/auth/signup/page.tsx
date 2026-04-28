'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase, isDemoMode } from '@/lib/supabase';
import { languages, Language } from '@/lib/i18n';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', language: 'en' as Language });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (isDemoMode) {
      const stored = localStorage.getItem('krishiai_demo_user');
      if (stored) router.replace('/dashboard');
    } else {
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) router.replace('/dashboard');
      });
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all fields');
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters');

    setLoading(true);
    try {
      if (isDemoMode) {
        const demoUser = { name: form.name || form.email.split('@')[0], email: form.email, isDemoUser: true };
        localStorage.setItem('krishiai_demo_user', JSON.stringify(demoUser));
        toast.success('Account created! Welcome to KrishiAI 🌾');
        setTimeout(() => router.push('/dashboard'), 600);
      } else {
        const { error, data } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: { data: { name: form.name, language_pref: form.language } },
        });
        if (error) throw error;
        // Set cookie so Next.js middleware allows access to protected routes
        document.cookie = 'supabase-auth-token=true; path=/; max-age=31536000; SameSite=Lax';
        toast.success('Account created! Welcome to KrishiAI 🌾');
        router.push('/dashboard');
      }
    } catch (err: any) {
      const msg = err?.error_description || err?.message || 'Signup failed. Please try again.';
      if (msg.toLowerCase().includes('rate limit')) {
        toast.error('Supabase Limit Reached: Please turn OFF "Confirm Email" in your Supabase Auth settings to bypass this error!');
      } else if (msg.toLowerCase().includes('already registered')) {
        toast.error('This email is already registered. Please go to Sign In.');
      } else {
        toast.error(msg);
      }
      // Using console.info to prevent Next.js from spawning an error overlay.
      console.info('Signup Result:', msg);
    } finally {
      setLoading(false);
    }
  };

  /* Password strength */
  const score =
    form.password.length >= 8
      ? (form.password.match(/[A-Z]/) ? 1 : 0) +
      (form.password.match(/[0-9]/) ? 1 : 0) +
      (form.password.match(/[^A-Za-z0-9]/) ? 1 : 0) + 1
      : 0;
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][score] ?? '';
  const strengthColor = ['', '#ef4444', '#f59e0b', '#22c55e', '#10b981'][score] ?? '';

  const fieldLabel: React.CSSProperties = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#c7d9cb',
    marginBottom: '0.5rem',
  };

  return (
    <div
      className="hero-grid"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingInline: '1.25rem',
        paddingBlock: '2rem',
        position: 'relative',
      }}
    >
      {/* Glow orbs */}
      <div style={{
        position: 'absolute', top: '20%', right: '15%',
        width: '22rem', height: '22rem',
        background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', left: '10%',
        width: '16rem', height: '16rem',
        background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div
        className="animate-scale-in"
        style={{ position: 'relative', width: '100%', maxWidth: '28rem' }}
      >
        {/* ── Logo & Title ── */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            gap: '0.625rem', marginBottom: '1.25rem',
          }}>
            <div
              className="animate-pulse-glow"
              style={{
                width: '3rem', height: '3rem', borderRadius: '0.875rem',
                background: 'linear-gradient(135deg, #4ade80, #16a34a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.375rem',
                boxShadow: '0 6px 20px rgba(34,197,94,0.3)',
              }}
            >
              🌾
            </div>
            <span
              className="font-display"
              style={{ fontWeight: 900, fontSize: '1.5rem', color: '#eef4f0' }}
            >
              Krishi<span className="gradient-text">AI</span>
            </span>
          </div>

          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#eef4f0', marginBottom: '0.375rem' }}>
            Join KrishiAI
          </h1>
          <p style={{ color: '#6b7d72', fontSize: '0.9rem' }}>
            Create your free farmer account today
          </p>

          {isDemoMode && (
            <div style={{
              marginTop: '1rem', padding: '0.625rem 1rem',
              background: 'rgba(245,158,11,0.08)',
              border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '0.625rem', color: '#fbbf24', fontSize: '0.8125rem',
            }}>
              🎭 Demo Mode — Fill any details to try the app
            </div>
          )}
        </div>

        {/* ── Card ── */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <form
            id="signup-form"
            onSubmit={handleSignup}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {/* Full Name */}
            <div>
              <label style={fieldLabel}>Full Name</label>
              <input
                id="signup-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Ramesh Kumar"
                className="input-field"
                autoComplete="name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label style={fieldLabel}>Email Address</label>
              <input
                id="signup-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="farmer@example.com"
                className="input-field"
                autoComplete="email"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label style={fieldLabel}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="signup-password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  className="input-field"
                  style={{ paddingRight: '3rem' }}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute', right: '0.875rem', top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent', border: 'none', cursor: 'pointer',
                    fontSize: '1rem', color: '#6b7d72',
                    display: 'flex', alignItems: 'center',
                  }}
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>

              {/* Strength meter */}
              {form.password.length > 0 && (
                <div style={{ marginTop: '0.625rem' }}>
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '0.25rem' }}>
                    {[1, 2, 3, 4].map(i => (
                      <div
                        key={i}
                        style={{
                          flex: 1, height: '3px', borderRadius: '2px',
                          background: i <= score ? strengthColor : 'rgba(255,255,255,0.08)',
                          transition: 'background 0.3s ease',
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: strengthColor || '#6b7d72' }}>
                    {strengthLabel || 'Too short (min. 8 chars)'}
                  </span>
                </div>
              )}
            </div>

            {/* Language */}
            <div>
              <label style={fieldLabel}>Preferred Language</label>
              <select
                id="signup-language"
                name="language"
                value={form.language}
                onChange={handleChange}
                className="input-field"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              id="signup-submit"
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', padding: '0.875rem', marginTop: '0.25rem' }}
            >
              {loading ? (
                <>
                  <span style={{
                    width: '1rem', height: '1rem',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#fff',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                    display: 'block',
                    flexShrink: 0,
                  }} />
                  Creating Account...
                </>
              ) : '🚀 Create Account'}
            </button>
          </form>

          {/* Footer link */}
          <div style={{
            marginTop: '1.5rem', paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            textAlign: 'center',
          }}>
            <p style={{ fontSize: '0.875rem', color: '#6b7d72' }}>
              Already have an account?{' '}
              <Link
                href="/auth/login"
                style={{ color: '#4ade80', fontWeight: 500, textDecoration: 'none' }}
              >
                Sign In →
              </Link>
            </p>
          </div>
        </div>

        {/* Benefits stripe */}
        <div style={{
          marginTop: '1.5rem',
          display: 'flex', justifyContent: 'center',
          gap: '1.5rem', flexWrap: 'wrap',
        }}>
          {['✅ Free forever', '✅ No spam', '✅ Cancel anytime'].map(t => (
            <span key={t} style={{ fontSize: '0.8rem', color: '#3d5244' }}>{t}</span>
          ))}
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
