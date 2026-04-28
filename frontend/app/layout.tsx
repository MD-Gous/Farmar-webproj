'use client';

import { useState } from 'react';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Language } from '@/lib/i18n';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>KrishiAI — Your Digital Krishi Officer</title>
        <meta name="description" content="KrishiAI – AI-powered agricultural advisory platform. Get 24/7 farming advice, crop disease detection, and government scheme guidance in Hindi, Kannada, and English." />
        <meta name="theme-color" content="#080d0a" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌾</text></svg>" />
      </head>
      <body className="bg-animated">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#0e1512',
              color: '#eef4f0',
              border: '1px solid rgba(34,197,94,0.25)',
              borderRadius: '0.875rem',
              fontSize: '0.9rem',
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            },
            success: { iconTheme: { primary: '#22c55e', secondary: '#0e1512' } },
            error:   { iconTheme: { primary: '#f87171', secondary: '#0e1512' } },
          }}
        />
        <Navbar language={language} onLanguageChange={setLanguage} />
        <main className="page-content">
          {children}
        </main>
      </body>
    </html>
  );
}
