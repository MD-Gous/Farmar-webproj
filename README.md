# 🌾 KrishiAI – Digital Krishi Officer

An AI-powered agricultural advisory platform for Indian farmers, providing 24/7 guidance in English, Hindi, and Kannada.

## 🚀 Features

- **AI Expert Chat** – Ask any farming question using text or voice
- **Crop Disease Detector** – Upload a photo to detect diseases with treatment advice
- **Government Schemes** – Browse 12+ agricultural schemes (PM-KISAN, PMFBY, KCC, etc.)
- **Multilingual** – English, Hindi (हिंदी), Kannada (ಕನ್ನಡ)
- **Supabase Auth** – Secure login/signup with profile management
- **Demo Mode** – Works without any API keys for evaluation

## 📁 Project Structure

```
farmar-adviser/
├── frontend/          ← Next.js 14 (App Router) + Tailwind CSS
│   ├── app/           ← Pages
│   │   ├── page.tsx              – Landing Page
│   │   ├── chat/                 – AI Chat
│   │   ├── crop-diagnosis/       – Disease Detector
│   │   ├── schemes/              – Government Schemes
│   │   ├── dashboard/            – User Dashboard
│   │   ├── profile/              – User Profile
│   │   └── auth/                 – Login & Signup
│   ├── components/    ← Reusable components
│   └── lib/           ← Supabase & i18n
└── backend/           ← Node.js + Express API
    ├── routes/
    │   ├── chat.js    – AI Chat (Gemini / mock)
    │   ├── image.js   – Crop Disease Analysis
    │   ├── schemes.js – Government Schemes Data
    │   └── history.js – Chat History
    └── middleware/auth.js
```

## ⚡ Quick Start

### 1. Start Backend
```bash
cd backend
npm install
npm start
# API runs on http://localhost:5000
```

### 2. Start Frontend
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:3000
```

### 3. Open Browser
Visit **http://localhost:3000** – the app works in demo mode immediately!

## 🔑 Configuration (Optional)

### Supabase (for real auth & data persistence)
1. Create project at [supabase.com](https://supabase.com)
2. Run the SQL schema below in Supabase SQL Editor
3. Update `frontend/.env.local` and `backend/.env`

**Supabase Schema:**
```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User profiles
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  name TEXT,
  email TEXT,
  language_pref TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chat history
CREATE TABLE chat_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  message TEXT NOT NULL,
  response TEXT NOT NULL,
  language TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own history" ON chat_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own history" ON chat_history FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### Gemini API (for real AI responses)
1. Get free API key at [aistudio.google.com](https://aistudio.google.com)
2. Add to `backend/.env`: `GEMINI_API_KEY=your-key`

## 🌐 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, Tailwind CSS |
| Backend | Node.js, Express.js |
| Auth & DB | Supabase |
| AI | Google Gemini API (with mock fallback) |
| Voice | Web Speech API |
| i18n | Custom EN/HI/KN system |

## 📱 Demo Mode

The app works **100% without any API keys** in demo mode:
- AI chat returns contextual farming responses
- Disease detection returns realistic mock diagnoses
- All 12 government schemes are available
- Auth shows demo notifications

---

Built for Indian Farmers 🇮🇳 | Digital Krishi Officer
