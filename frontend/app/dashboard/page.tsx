'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase, isDemoMode } from '@/lib/supabase';
import LoadingSpinner from '@/components/LoadingSpinner';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const DEMO_USER = { name: 'Ramesh Kumar', email: 'demo@farmer.com', language_pref: 'en' };

const QUICK_ACTIONS = [
  { id: 'action-chat',      icon: '🤖', label: 'Ask AI Advisor', desc: 'Get instant farming advice', href: '/chat',          color: '#22c55e' },
  { id: 'action-diagnosis', icon: '🔬', label: 'Crop Diagnosis',  desc: 'Upload crop photo',           href: '/crop-diagnosis', color: '#10b981' },
  { id: 'action-schemes',   icon: '📋', label: 'View Schemes',    desc: 'Find govt. subsidies',        href: '/schemes',        color: '#34d399' },
  { id: 'action-profile',   icon: '👤', label: 'My Profile',      desc: 'Manage account',              href: '/profile',        color: '#4ade80' },
];

const TIPS = [
  { icon: '🌧️', tip: 'La Niña pattern this season — expect above-normal rainfall in most regions. Ensure proper drainage in fields.', tag: 'Weather Alert' },
  { icon: '🌾', tip: 'Kharif sowing season begins June–July. Prepare your soil with organic matter and get your KCC loan sanctioned early.', tag: 'Seasonal Tip' },
  { icon: '💰', tip: 'PM-KISAN 18th installment expected soon. Ensure your Aadhaar-bank link is updated at pmkisan.gov.in', tag: 'Scheme Update' },
  { icon: '🔬', tip: 'Get a free Soil Health Card from your nearest KVK. Balanced soil nutrition can increase yield by 20–30%.', tag: 'Pro Tip' },
];

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [chatHistory, setChatHistory] = useState<any[]>([]);
  const [diagHistory, setDiagHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ queries: 0, schemes: 12, diseases: 0 });

  useEffect(() => {
    async function load() {
      let currentUserId = null;

      if (isDemoMode) {
        setUser(DEMO_USER);
        // Load from localStorage for demo mode
        try {
          const chatStored = JSON.parse(localStorage.getItem('krishiai_history') || '[]');
          setChatHistory(chatStored.slice(0, 3));
          setStats(prev => ({ ...prev, queries: chatStored.length }));
        } catch { /* ignore */ }
        setLoading(false);
      } else {
        const { data } = await supabase.auth.getUser();
        if (data.user) {
          setUser(data.user?.user_metadata || { name: data.user.email?.split('@')[0] });
          currentUserId = data.user.id;
        }
        setLoading(false);
      }

      // Fetch history from backend
      try {
        const userParam = currentUserId ? `?userId=${currentUserId}` : '';
        
        // Fetch Chat History
        const chatRes = await fetch(`${API_URL}/api/history/chat${userParam}`);
        const chatData = await chatRes.json();
        setChatHistory(chatData.history?.slice(0, 3) || []);
        setStats(prev => ({ ...prev, queries: chatData.history?.length || 0 }));

        // Fetch Diagnosis History
        const diagRes = await fetch(`${API_URL}/api/history/diagnosis${userParam}`);
        const diagData = await diagRes.json();
        setDiagHistory(diagData.history?.slice(0, 3) || []);
        setStats(prev => ({ ...prev, diseases: diagData.history?.length || 0 }));
      } catch (err) {
        console.error('History reach error:', err);
      }
    }
    load();
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning 🌅';
    if (h < 17) return 'Good Afternoon ☀️';
    return 'Good Evening 🌙';
  };

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    } catch { return ''; }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <LoadingSpinner size="lg" text="Loading your forest dashboard..." />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', paddingTop: '2.5rem', paddingBottom: '4.4rem', paddingInline: '1.25rem' }}>
      <div style={{ maxWidth: '64rem', marginInline: 'auto' }}>

        {/* ── Welcome Header ───────────────────────────────────────── */}
        <div className="animate-slide-up" style={{ marginBottom: '2rem' }}>
          <p style={{ color: '#22c55e', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.375rem' }}>
            {greeting()}
          </p>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 900, color: '#eef4f0', lineHeight: 1.2, marginBottom: '0.5rem' }}>
            Welcome back, <span className="gradient-text">{user?.name || 'Farmer'}</span>!
          </h1>
          <p style={{ color: '#6b7d72', fontSize: '0.9375rem' }}>Your Digital Krishi Officer is ready to help 🌾</p>
        </div>

        {/* ── Stats Row ────────────────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.875rem', marginBottom: '2rem' }}>
          {[
            { label: 'Total Queries', value: stats.queries, icon: '💬' },
            { label: 'Live Schemes', value: stats.schemes, icon: '🏛️' },
            { label: 'Crops Analyzed', value: stats.diseases, icon: '🔬' },
          ].map((stat, i) => (
            <div key={i} className="stat-card" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
              <div className="gradient-text font-display" style={{ fontSize: '1.75rem', fontWeight: 900, lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: '0.8rem', color: '#6b7d72', marginTop: '0.25rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ── Quick Actions ─────────────────────────────────────────── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#eef4f0', marginBottom: '1rem' }}>⚡ Quick Actions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(9rem, 1fr))', gap: '0.75rem' }}>
            {QUICK_ACTIONS.map(action => (
              <Link key={action.id} href={action.href} style={{ textDecoration: 'none' }}>
                <div id={action.id} className="surface-card" style={{ padding: '1.25rem', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{
                    width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem',
                    background: action.color + '18', border: `1px solid ${action.color}35`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.25rem', marginInline: 'auto', marginBottom: '0.75rem',
                  }}>
                    {action.icon}
                  </div>
                  <p style={{ fontWeight: 600, color: '#eef4f0', fontSize: '0.875rem', lineHeight: 1.3, marginBottom: '0.25rem' }}>{action.label}</p>
                  <p style={{ fontSize: '0.75rem', color: '#6b7d72' }}>{action.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Three-col Section ───────────────────────────────────────── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))',
          gap: '1.5rem',
        }}>

          {/* Conversations */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.125rem' }}>
              <h2 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#eef4f0' }}>💬 Recent Chats</h2>
              <Link href="/chat" style={{ fontSize: '0.75rem', color: '#4ade80', textDecoration: 'none' }}>More →</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {chatHistory.length > 0 ? chatHistory.map((item, i) => (
                <div key={i} className="surface-card" style={{ padding: '0.875rem' }}>
                  <p className="line-clamp-1" style={{ fontSize: '0.8125rem', color: '#eef4f0', fontWeight: 600, marginBottom: '0.25rem' }}>{item.message}</p>
                  <p className="line-clamp-2" style={{ fontSize: '0.75rem', color: '#6b7d72', lineHeight: 1.4 }}>{item.response}</p>
                </div>
              )) : <div className="surface-card" style={{ padding: '1.5rem', textAlign: 'center', fontSize: '0.8125rem', color: '#3d5244' }}>No chats yet</div>}
            </div>
          </div>

          {/* Diagnoses */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.125rem' }}>
              <h2 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#eef4f0' }}>🔬 Diagnoses</h2>
              <Link href="/crop-diagnosis" style={{ fontSize: '0.75rem', color: '#4ade80', textDecoration: 'none' }}>More →</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {diagHistory.length > 0 ? diagHistory.map((item, i) => (
                <div key={i} className="surface-card" style={{ padding: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>🌿</div>
                  <div>
                    <p style={{ fontSize: '0.8125rem', color: '#eef4f0', fontWeight: 600 }}>{item.diagnosis_name}</p>
                    <p style={{ fontSize: '0.75rem', color: '#6b7d72' }}>{item.crop} &bull; {formatTime(item.created_at)}</p>
                  </div>
                </div>
              )) : <div className="surface-card" style={{ padding: '1.5rem', textAlign: 'center', fontSize: '0.8125rem', color: '#3d5244' }}>No diagnoses yet</div>}
            </div>
          </div>

          {/* Tips */}
          <div>
            <h2 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#eef4f0', marginBottom: '1.125rem' }}>📌 Tips</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {TIPS.slice(0, 3).map((item, i) => (
                <div key={i} className="surface-card" style={{ padding: '0.875rem', display: 'flex', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                  <p style={{ fontSize: '0.75rem', color: '#9db8a4', lineHeight: 1.5 }}>{item.tip}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
