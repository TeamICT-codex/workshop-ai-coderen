'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Start', icon: '🏠', number: null },
  { href: '/google-ai-studio', label: 'Google AI Studio', icon: '💬', number: 1 },
  { href: '/firebase-studio', label: 'Firebase Studio', icon: '🔥', number: 2 },
  { href: '/antigravity', label: 'Antigravity', icon: '🚀', number: 3 },
  { href: '/github', label: 'GitHub', icon: '📦', number: 4 },
  { href: '/vercel', label: 'Vercel', icon: '🌐', number: 5 },
  { href: '/supabase', label: 'Supabase', icon: '🗄️', number: 6 },
  { href: '/publiceren', label: 'Publiceren en delen', icon: '📤', number: 7 },
  { href: '/troubleshooting', label: 'Problemen oplossen', icon: '🔧', number: 8 },
  { href: '/volgende-stappen', label: 'Volgende stappen', icon: '🎯', number: 9 },
  { href: '/projecten', label: 'Kant-en-klare projecten', icon: '💡', number: null },
  { href: '/glossarium', label: 'Glossarium', icon: '📖', number: null },
];

interface NavigationProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Navigation({ isOpen, onClose }: NavigationProps) {
  const pathname = usePathname();

  // Calculate progress (only for numbered items)
  const numberedItems = navItems.filter(item => item.number !== null);
  const currentIndex = numberedItems.findIndex(item => item.href === pathname);
  const progress = currentIndex >= 0 ? Math.round(((currentIndex + 1) / numberedItems.length) * 100) : 0;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <Link href="/" className="sidebar-logo" onClick={onClose}>
          <span className="sidebar-logo-icon">🎓</span>
          <span>AI coderen</span>
        </Link>
      </div>

      <nav>
        <ul className="nav-list">
          {navItems.map((item, index) => (
            <li key={item.href} className={`nav-item ${item.number === null && index > 0 ? 'nav-item-extra' : ''}`}>
              <Link
                href={item.href}
                className={`nav-link ${pathname === item.href ? 'active' : ''}`}
                onClick={onClose}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.number && <span className="nav-number">{item.number}</span>}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="progress-section">
        <div className="progress-label">Voortgang: {progress}%</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </aside>
  );
}
