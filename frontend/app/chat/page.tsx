'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import ChatBubble from '@/components/ChatBubble';
import toast from 'react-hot-toast';
import { supabase, isDemoMode } from '@/lib/supabase';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

type Message = {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
};

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'EN', emoji: '🇬🇧' },
  { code: 'hi', label: 'HI', emoji: '🇮🇳' },
  { code: 'kn', label: 'KN', emoji: '🇮🇳' },
];

const QUICK_QUESTIONS = [
  '🌾 What fertilizer for wheat?',
  '🍅 My tomato has yellow leaves',
  '💰 What is PM-KISAN scheme?',
  '💧 Best irrigation for cotton',
  '🐛 How to kill aphids organically?',
  '🌧️ How much water for rice?',
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      content: '🌾 **Namaste!** I am your Digital Krishi Officer.\n\nAsk me anything about:\n• Crop diseases & treatments\n• Fertilizers & soil health\n• Irrigation schedules\n• Government schemes\n• Market prices & more\n\nType your question or tap a quick option below!',
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');
  const [isListening, setIsListening] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);

  // Get logged-in user for Supabase chat storage
  useEffect(() => {
    if (!isDemoMode) {
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) setUserId(data.user.id);
      });
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
        setUserId(session?.user?.id ?? null);
      });
      return () => subscription.unsubscribe();
    }
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      content: text.trim(),
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          language,
          userId: userId ?? undefined,  // sends user id for Supabase storage
        }),
      });

      if (!res.ok) throw new Error('Failed to get response');
      const data = await res.json();

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);

      // Demo mode: save to localStorage so Dashboard can show recent chats
      if (isDemoMode) {
        try {
          const stored = JSON.parse(localStorage.getItem('krishiai_history') || '[]');
          stored.unshift({
            id: aiMsg.id,
            message: text.trim(),
            response: data.response,
            language,
            created_at: new Date().toISOString(),
          });
          localStorage.setItem('krishiai_history', JSON.stringify(stored.slice(0, 50)));
        } catch { /* ignore storage errors */ }
      }
    } catch {
      toast.error('Could not reach the AI advisor. Make sure the backend is running.');
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        content: '❌ Could not connect to AI advisor. Please check that the backend server is running on port 5000.',
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } finally {
      setLoading(false);
    }
  }, [loading, language, userId]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const startVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      return toast.error('Voice input is not supported in this browser. Try Chrome.');
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    const langMap: Record<string, string> = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN' };
    recognition.lang = langMap[language] || 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      toast.success(`Heard: "${transcript}"`);
    };
    recognition.onerror = () => {
      setIsListening(false);
      toast.error('Voice recognition failed. Please try again.');
    };
    recognition.start();
  };

  const stopVoice = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
  };

  const clearChat = () => {
    setMessages([{
      id: 'welcome',
      content: '🌾 Chat cleared. How can I help you today?',
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 4rem)',
      maxWidth: '52rem',
      margin: '0 auto',
      paddingInline: '1rem',
    }}>

      {/* ── Header ────────────────────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingBlock: '0.875rem',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            className="animate-pulse-glow"
            style={{
              width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.125rem', flexShrink: 0,
            }}
          >
            🌾
          </div>
          <div>
            <h1 style={{ fontWeight: 700, color: '#eef4f0', fontSize: '0.9375rem', lineHeight: 1 }}>AI Farm Advisor</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '3px' }}>
              <span style={{
                width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e',
                display: 'inline-block', animation: 'pulse 2s ease-in-out infinite',
              }} />
              <span style={{ fontSize: '0.75rem', color: '#6b7d72' }}>Online • 24/7</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* Language pills */}
          <div style={{
            display: 'flex', gap: '3px',
            background: 'var(--surface-2)',
            borderRadius: '0.5rem', padding: '3px',
            border: '1px solid var(--border)',
          }}>
            {LANGUAGE_OPTIONS.map(l => (
              <button
                key={l.code}
                id={`lang-${l.code}`}
                onClick={() => setLanguage(l.code)}
                style={{
                  padding: '0.25rem 0.5rem', borderRadius: '0.375rem', fontSize: '0.75rem',
                  fontWeight: 600, border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  background: language === l.code ? '#22c55e' : 'transparent',
                  color: language === l.code ? '#fff' : '#6b7d72',
                  transition: 'all 0.15s ease',
                }}
              >
                {l.emoji} {l.label}
              </button>
            ))}
          </div>

          {/* Clear */}
          <button
            onClick={clearChat}
            title="Clear chat"
            style={{
              padding: '0.4rem', borderRadius: '0.5rem', fontSize: '1rem',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: '#6b7d72', transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#f87171'; (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#6b7d72'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
          >
            🗑️
          </button>
        </div>
      </div>

      {/* ── Messages ──────────────────────────────────────────────── */}
      <div
        className="scrollbar-thin"
        style={{
          flex: 1, overflowY: 'auto', paddingBlock: '1.25rem',
          display: 'flex', flexDirection: 'column', gap: '1rem',
        }}
      >
        {messages.map(msg => (
          <ChatBubble
            key={msg.id}
            message={msg.content}
            isUser={msg.isUser}
            timestamp={msg.timestamp}
          />
        ))}

        {loading && (
          <ChatBubble message="" isUser={false} isTyping={true} />
        )}
        <div ref={bottomRef} />
      </div>

      {/* ── Quick Questions ────────────────────────────────────────── */}
      {messages.length <= 2 && !loading && (
        <div style={{ paddingBottom: '0.75rem', flexShrink: 0 }}>
          <p style={{ fontSize: '0.75rem', color: '#3d5244', marginBottom: '0.5rem', paddingInline: '0.25rem' }}>
            Quick questions:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {QUICK_QUESTIONS.map((q, i) => (
              <button
                key={i}
                id={`quick-q-${i}`}
                onClick={() => sendMessage(q.replace(/^[🌾🍅💰💧🐛🌧️] /, ''))}
                style={{
                  fontSize: '0.8125rem', padding: '0.4rem 0.875rem',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  color: '#9ca3af', borderRadius: '9999px', cursor: 'pointer',
                  transition: 'all 0.15s ease', fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = 'var(--surface-3)';
                  el.style.borderColor = 'rgba(34,197,94,0.35)';
                  el.style.color = '#eef4f0';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = 'var(--surface-2)';
                  el.style.borderColor = 'var(--border)';
                  el.style.color = '#9ca3af';
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Input Bar ─────────────────────────────────────────────── */}
      <div style={{
        paddingBlock: '0.875rem',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        flexShrink: 0,
      }}>
        <form id="chat-form" onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
          {/* Textarea wrapper */}
          <div style={{
            flex: 1,
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            borderRadius: '1rem',
            overflow: 'hidden',
            transition: 'border-color 0.2s ease',
          }}
            onFocusCapture={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(34,197,94,0.45)'}
            onBlurCapture={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
          >
            <textarea
              ref={inputRef}
              id="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                language === 'hi' ? 'कोई भी खेती का सवाल पूछें...'
                  : language === 'kn' ? 'ಯಾವುದೇ ಕೃಷಿ ಪ್ರಶ್ನೆ ಕೇಳಿ...'
                  : 'Ask any farming question...'
              }
              rows={1}
              style={{
                width: '100%', padding: '0.8125rem 1rem',
                background: 'transparent', color: '#eef4f0',
                fontSize: '0.9375rem', resize: 'none', outline: 'none',
                border: 'none', fontFamily: 'inherit', maxHeight: '8rem',
                lineHeight: 1.5,
              }}
            />
          </div>

          {/* Voice */}
          <button
            id="voice-btn"
            type="button"
            onClick={isListening ? stopVoice : startVoice}
            title={isListening ? 'Stop listening' : 'Voice input'}
            style={{
              width: '2.75rem', height: '2.75rem', borderRadius: '0.875rem', flexShrink: 0,
              border: 'none', cursor: 'pointer', fontSize: '1.125rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s ease',
              background: isListening ? '#ef4444' : 'var(--surface-2)',
              color: isListening ? '#fff' : '#6b7d72',
              boxShadow: isListening ? '0 0 16px rgba(239,68,68,0.4)' : 'none',
              animation: isListening ? 'pulse 1s ease-in-out infinite' : 'none',
            }}
          >
            🎙️
          </button>

          {/* Send */}
          <button
            id="chat-send-btn"
            type="submit"
            disabled={!input.trim() || loading}
            style={{
              width: '2.75rem', height: '2.75rem', borderRadius: '0.875rem', flexShrink: 0,
              border: 'none', cursor: 'pointer', fontSize: '1.125rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: (!input.trim() || loading)
                ? 'rgba(34,197,94,0.2)'
                : 'linear-gradient(135deg, #16a34a, #22c55e)',
              color: (!input.trim() || loading) ? 'rgba(34,197,94,0.4)' : '#fff',
              transition: 'all 0.2s ease',
              boxShadow: (!input.trim() || loading) ? 'none' : '0 4px 14px rgba(34,197,94,0.3)',
            }}
          >
            {loading
              ? <span style={{ width: '1.125rem', height: '1.125rem', border: '2px solid rgba(34,197,94,0.3)', borderTopColor: '#22c55e', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'block' }} />
              : <span style={{ display: 'flex' }}>↑</span>
            }
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#3d5244', marginTop: '0.5rem' }}>
          Press Enter to send • Shift+Enter for new line
        </p>
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
