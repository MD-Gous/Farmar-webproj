'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase, isDemoMode } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error('Please fill all fields');

    setLoading(true);
    try {
      if (isDemoMode) {
        // Save demo user so Navbar picks it up
        const demoUser = { name: email.split('@')[0] || 'Farmer', email, isDemoUser: true };
        localStorage.setItem('krishiai_demo_user', JSON.stringify(demoUser));
        toast.success('Welcome back! 🌾');
        setTimeout(() => router.push('/dashboard'), 600);
      } else {
        const { error, data } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // Set cookie so Next.js middleware allows access to protected routes
        document.cookie = 'supabase-auth-token=true; path=/; max-age=31536000; SameSite=Lax';
        toast.success('Welcome back! 🌾');
        router.push('/dashboard');
      }
    } catch (err: any) {
      toast.error(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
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
        paddingBottom: '2rem',
        position: 'relative',
      }}
    >
      {/* Background glow orbs */}
      <div style={{
        position: 'absolute', top: '25%', left: '20%',
        width: '20rem', height: '20rem',
        background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '25%', right: '15%',
        width: '16rem', height: '16rem',
        background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', width: '100%', maxWidth: '26rem' }} className="animate-scale-in">

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1.25rem' }}>
            <div
              className="animate-pulse-glow"
              style={{
                width: '3rem', height: '3rem', borderRadius: '0.875rem',
                background: 'linear-gradient(135deg, #4ade80, #16a34a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.375rem', boxShadow: '0 6px 20px rgba(34,197,94,0.3)',
              }}
            >
              🌾
            </div>
            <span className="font-display" style={{ fontWeight: 900, fontSize: '1.5rem', color: '#eef4f0' }}>
              Krishi<span className="gradient-text">AI</span>
            </span>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#eef4f0', marginBottom: '0.375rem' }}>
            Welcome Back
          </h1>
          <p style={{ color: '#6b7d72', fontSize: '0.9rem' }}>Sign in to your farmer account</p>

          {isDemoMode && (
            <div style={{
              marginTop: '1rem', padding: '0.625rem 1rem',
              background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '0.625rem', color: '#fbbf24', fontSize: '0.8125rem',
            }}>
              🎭 Demo Mode — Use any email/password
            </div>
          )}
        </div>

        {/* Card */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <form id="login-form" onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#c7d9cb', marginBottom: '0.5rem' }}>
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="farmer@example.com"
                className="input-field"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#c7d9cb', marginBottom: '0.5rem' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field"
                  style={{ paddingRight: '3rem' }}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute', right: '0.875rem', top: '50%', transform: 'translateY(-50%)',
                    background: 'transparent', border: 'none', cursor: 'pointer',
                    fontSize: '1rem', color: '#6b7d72', transition: 'color 0.15s ease',
                    display: 'flex', alignItems: 'center',
                  }}
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: '100%', padding: '0.875rem', marginTop: '0.25rem' }}
            >
              {loading ? (
                <>
                  <span style={{
                    width: '1rem', height: '1rem', border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'block',
                  }} />
                  Signing in...
                </>
              ) : '→ Sign In'}
            </button>
          </form>

          <div style={{
            marginTop: '1.5rem', paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            textAlign: 'center',
          }}>
            <p style={{ fontSize: '0.875rem', color: '#6b7d72' }}>
              Don't have an account?{' '}
              <Link href="/auth/signup" style={{ color: '#4ade80', fontWeight: 500, textDecoration: 'none', transition: 'color 0.15s ease' }}>
                Create Account →
              </Link>
            </p>
          </div>

          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <Link href="/chat" style={{ fontSize: '0.8125rem', color: '#3d5244', textDecoration: 'none', transition: 'color 0.15s ease' }}>
              Continue without account →
            </Link>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
