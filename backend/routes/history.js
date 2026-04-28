const express = require('express');
const router = express.Router();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder'
);

const isSupabaseConfigured =
  process.env.SUPABASE_URL &&
  process.env.SUPABASE_URL !== 'https://placeholder.supabase.co';

// Mock data fallbacks
const mockChatHistory = [
  { id: 'm1', message: 'Wheat fertilizer?', response: 'Use NPK 20-20-20...', created_at: new Date().toISOString() }
];
const mockDiagnosisHistory = [
  { id: 'd1', diagnosis_name: 'Late Blight', crop: 'Tomato', confidence: 92, created_at: new Date().toISOString() }
];

// GET /api/history/chat
router.get('/chat', async (req, res) => {
  const { userId, limit = 10 } = req.query;
  if (!isSupabaseConfigured) return res.json({ success: true, history: mockChatHistory, isMock: true });

  try {
    let query = supabase.from('chat_history').select('*').order('created_at', { ascending: false }).limit(parseInt(limit));
    if (userId) query = query.eq('user_id', userId);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, history: data || [] });
  } catch (err) {
    res.json({ success: true, history: mockChatHistory, isMock: true });
  }
});

// GET /api/history/diagnosis
router.get('/diagnosis', async (req, res) => {
  const { userId, limit = 10 } = req.query;
  if (!isSupabaseConfigured) return res.json({ success: true, history: mockDiagnosisHistory, isMock: true });

  try {
    let query = supabase.from('diagnosis_history').select('*').order('created_at', { ascending: false }).limit(parseInt(limit));
    if (userId) query = query.eq('user_id', userId);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, history: data || [] });
  } catch (err) {
    res.json({ success: true, history: mockDiagnosisHistory, isMock: true });
  }
});

// GET /api/history (LEGACY - for backward compatibility)
router.get('/', async (req, res) => {
  const { userId, limit = 10 } = req.query;
  if (!isSupabaseConfigured) return res.json({ success: true, history: mockChatHistory, isMock: true });
  try {
    let query = supabase.from('chat_history').select('*').order('created_at', { ascending: false }).limit(parseInt(limit));
    if (userId) query = query.eq('user_id', userId);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, history: data || [] });
  } catch (err) {
    res.json({ success: true, history: mockChatHistory, isMock: true });
  }
});

module.exports = router;
