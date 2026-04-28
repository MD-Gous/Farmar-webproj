'use client';

import { useState, useEffect } from 'react';
import { supabase, isDemoMode } from '@/lib/supabase';
import { languages, Language } from '@/lib/i18n';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import LoadingSpinner from '@/components/LoadingSpinner';

const DEMO_USER = {
  name: 'Ramesh Kumar',
  email: 'demo@farmer.com',
  id: 'demo-user-123',
  language_pref: 'en',
  created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
};

type UserData = {
  id: string;
  name?: string;
  email?: string;
  language_pref?: string;
  created_at?: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [form, setForm] = useState({ name: '', language_pref: 'en' as Language });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      if (isDemoMode) {
        try {
          const stored = localStorage.getItem('krishiai_demo_user');
          const data = stored ? JSON.parse(stored) : DEMO_USER;
          setUser(data);
          setForm({ name: data.name || '', language_pref: (data.language_pref as Language) || 'en' });
        } catch {
          setUser(DEMO_USER);
          setForm({ name: DEMO_USER.name, language_pref: DEMO_USER.language_pref as Language });
        }
        setLoading(false);
        return;
      }
      const { data } = await supabase.auth.getUser();
      if (!data.user) { router.push('/auth/login'); return; }
      const profile: UserData = { 
        ...(data.user.user_metadata as any), 
        email: data.user.email, 
        created_at: data.user.created_at, 
        id: data.user.id 
      };
      setUser(profile);
      setForm({ 
        name: profile.name || '', 
        language_pref: (profile.language_pref as Language) || 'en' 
      });
      setLoading(false);
    }
    load();
  }, [router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isDemoMode) {
        await new Promise(r => setTimeout(r, 600));
        const updated = { ...user, ...form };
        localStorage.setItem('krishiai_demo_user', JSON.stringify(updated));
        setUser(updated);
        toast.success('Profile updated locally! 🌾');
      } else {
        const { error } = await supabase.auth.updateUser({ data: form });
        if (error) throw error;
        toast.success('Profile updated on Supabase! ✅');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    if (isDemoMode) {
      localStorage.removeItem('krishiai_demo_user');
      setUser(null);
      toast.success('Logged out successfully');
      router.push('/');
      return;
    }
    await supabase.auth.signOut();
    toast.success('Logged out from Supabase');
    router.push('/');
  };

  const joinDate = user?.created_at ? new Date(user.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : '';

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <LoadingSpinner size="lg" text="Loading your profile..." />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', paddingInline: '1.25rem', paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: '32rem', marginInline: 'auto' }}>
        
        {/* ── Header ────────────────────────────────────────────── */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="animate-pulse-glow" style={{
            width: '5.5rem', height: '5.5rem', borderRadius: '1.5rem',
            background: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(16,185,129,0.1))',
            border: '1px solid rgba(34,197,94,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2.5rem', marginInline: 'auto', marginBottom: '1.25rem',
          }}>
            👤
          </div>
          <h1 className="font-display" style={{ fontSize: '1.875rem', fontWeight: 900, color: '#eef4f0', marginBottom: '0.25rem' }}>
            {user?.name || 'Farmer'}
          </h1>
          <p style={{ color: '#6b7d72', fontSize: '0.875rem' }}>{user?.email}</p>
          {joinDate && <p style={{ fontSize: '0.75rem', color: '#3d5244', marginTop: '0.5rem' }}>Member since {joinDate}</p>}
          
          {isDemoMode && (
            <div style={{
              marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.375rem 0.875rem', background: 'rgba(245,158,11,0.08)',
              border: '1px solid rgba(245,158,11,0.2)', borderRadius: '0.625rem',
              color: '#fbbf24', fontSize: '0.75rem',
            }}>
              🎭 Demo Mode — Local Storage Session
            </div>
          )}
        </div>

        {/* ── Stats Indicators ───────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {[
            { value: '🌾', label: 'Farmer' },
            { value: languages.find(l => l.code === (form.language_pref || 'en'))?.flag || '🇬🇧', label: 'Language' },
            { value: '🛡️', label: 'Secure' },
          ].map((item, i) => (
            <div key={i} className="surface-card" style={{ padding: '0.875rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem' }}>{item.value}</div>
              <div style={{ fontSize: '0.7rem', color: '#4d6153', marginTop: '0.375rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
            </div>
          ))}
        </div>

        {/* ── Settings Card ───────────────────────────────────────── */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#eef4f0', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            ✏️ Profile Settings
          </h2>
          
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#c7d9cb', marginBottom: '0.5rem' }}>
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
                className="input-field"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#c7d9cb', marginBottom: '0.5rem' }}>
                Preferred Language
              </label>
              <select
                id="profile-language"
                value={form.language_pref}
                onChange={e => setForm({ ...form, language_pref: e.target.value as Language })}
                className="input-field"
                style={{ background: '#0a0d0a' }}
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>

            <button
              id="save-profile-btn"
              type="submit"
              disabled={saving}
              className="btn-primary"
              style={{ padding: '0.8125rem', marginTop: '0.5rem' }}
            >
              {saving ? 'Saving changes...' : '💾 Save Profile'}
            </button>
          </form>
        </div>

        {/* ── Danger Zone ────────────────────────────────────────── */}
        <div style={{ 
          background: 'rgba(239,68,68,0.03)', 
          border: '1px solid rgba(239,68,68,0.1)',
          borderRadius: '1.125rem', padding: '1.25rem' 
        }}>
          <h3 style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#fca5a5', marginBottom: '1rem' }}>Account Actions</h3>
          <button
            id="logout-btn"
            onClick={handleLogout}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.625rem',
              padding: '0.75rem', borderRadius: '0.75rem',
              background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
              color: '#f87171', fontSize: '0.875rem', fontWeight: 600,
              cursor: 'pointer', transition: 'all 0.15s ease'
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.15)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(239,68,68,0.4)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(239,68,68,0.2)'; }}
          >
            🚪 Sign Out of Account
          </button>
        </div>

      </div>
    </div>
  );
}
