'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap" rel="stylesheet" />
        <title>Workshop: AI-Ondersteund Coderen</title>
        <meta name="description" content="Leer stap voor stap coderen met AI-hulp. Van Google AI Studio tot gepubliceerde applicatie." />
      </head>
      <body>
        {/* Mobile Header */}
        <div className="mobile-header" style={{ display: 'none' }}>
          <button
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Menu"
          >
            ☰
          </button>
          <span style={{ fontWeight: 600 }}>🎓 AI Coderen</span>
          <div style={{ width: 40 }} />
        </div>

        <div className="layout">
          <Navigation isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="main-content">
            <div className="content-container">
              {children}
            </div>
          </main>
        </div>

        <style jsx global>{`
          @media (max-width: 768px) {
            .mobile-header {
              display: flex !important;
            }
          }
        `}</style>
      </body>
    </html>
  );
}
