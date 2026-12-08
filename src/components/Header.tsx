import { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from '../types/portfolio';

interface HeaderProps {
  personName: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { href: '#karya', label: 'Karya' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#kontak', label: 'Kontak' },
] as const;

export function Header({ personName, theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  function closeDrawer(restoreFocus = true) {
    setMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  }

  const nextThemeLabel = theme === 'light' ? 'Mode Gelap' : 'Mode Terang';

  return (
    <>
      <a href="#konten-utama" className="skip-link">
        Langsung ke konten utama
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#atas" className="brand-mark">
            {personName}
          </a>

          <div className="header-controls">
            <nav className="desktop-nav" aria-label="Navigasi utama">
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={`Ubah tampilan ke ${nextThemeLabel}`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                {theme === 'light' ? (
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                ) : (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </>
                )}
              </svg>
              <span className="theme-toggle-text">{nextThemeLabel}</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="navigasi-seluler"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
              <span>Menu</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            className="mobile-drawer-backdrop"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeDrawer(true);
              }
            }}
          >
            <div
              id="navigasi-seluler"
              ref={drawerRef}
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
            >
              <div className="mobile-drawer-header">
                <span className="mono-meta">NAVIGASI</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => closeDrawer(true)}
                  aria-label="Tutup menu navigasi"
                >
                  Tutup
                </button>
              </div>

              <nav aria-label="Navigasi seluler">
                <ul className="mobile-nav-list">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="mobile-nav-link"
                        onClick={() => closeDrawer(false)}
                      >
                        <span>{item.label}</span>
                        <span className="mono-meta" aria-hidden="true">
                          {item.href}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
