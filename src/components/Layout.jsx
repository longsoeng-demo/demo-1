import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Check, Menu, Monitor, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { useBag } from '../context/useBag';
import { KILN_CYCLE } from '../data/studioData';
import { closeTopLayer, useModalDialog } from '../utils/topLayer';
import { navigateWithTransition } from '../utils/viewTransition';
import BagDrawer from './BagDrawer';

const CURRENT_YEAR = new Date().getFullYear();

const NAV_ITEMS = [
  { path: '/', num: '01', label: 'Studio' },
  { path: '/collection', num: '02', label: 'Objects' },
  { path: '/visit', num: '03', label: 'Pavilion' },
];

function getInitialThemePreference() {
  try {
    const saved = localStorage.getItem('color-scheme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access failures
  }
  return 'system';
}

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applySchemeMeta(pref) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!meta) return;
  meta.setAttribute('content', pref === 'system' ? 'light dark' : pref);
}

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems, openDrawer, toastMessage } = useBag();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileDialogRef = useRef(null);

  const [themePref, setThemePref] = useState(getInitialThemePreference);
  const [systemScheme, setSystemScheme] = useState(getSystemScheme);

  useModalDialog(mobileDialogRef, mobileMenuOpen, () => setMobileMenuOpen(false));

  // Keep system preference label accurate when OS changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystemScheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync color-scheme across browser tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== 'color-scheme') return;
      const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system';
      setThemePref(next);
      applySchemeMeta(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleSelectTheme = (next) => {
    setThemePref(next);
    applySchemeMeta(next);
    try {
      if (next === 'system') {
        localStorage.removeItem('color-scheme');
      } else {
        localStorage.setItem('color-scheme', next);
      }
    } catch {
      // Theme is still applied via <meta> even if persistence fails
    }
  };

  const handleNavClick = (event, path) => {
    event.preventDefault();
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigateWithTransition(navigate, path);
  };

  const handleMobileNav = (event, path) => {
    event.preventDefault();
    closeTopLayer(mobileDialogRef.current).then(() => {
      setMobileMenuOpen(false);
      if (location.pathname !== path) {
        navigateWithTransition(navigate, path);
      }
    });
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="scroll-progress" aria-hidden="true" />

      <header className="site-header">
        <div className="container site-header__inner">
          <a
            href="/"
            className="brand-mark"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label="KŌBŌ Studio Home"
          >
            <span className="brand-mark__word">KŌBŌ</span>
            <span className="brand-mark__sub">Kyoto · Copenhagen</span>
          </a>

          <nav className="primary-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={isActive ? 'nav-link nav-link--active' : 'nav-link'}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-link__num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="bag-trigger"
              onClick={openDrawer}
              aria-label={`Open Studio Bag (${totalItems} items)`}
            >
              <ShoppingBag size={16} aria-hidden="true" />
              <span>Bag</span>
              <span
                className={
                  totalItems > 0
                    ? 'bag-trigger__badge'
                    : 'bag-trigger__badge bag-trigger__badge--empty'
                }
              >
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="brand-mark">
                <span className="brand-mark__word">KŌBŌ</span>
              </div>
              <p>
                Anagama wood-fired stoneware and seasonal tea hospitality shaped by wild Shigaraki
                earth, red pine ash, and slow architectural light.
              </p>
            </div>

            <div>
              <h2 className="footer-col__title">Navigation</h2>
              <ul className="footer-links">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <a href={item.path} onClick={(e) => handleNavClick(e, item.path)}>
                      {item.num} — {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="footer-col__title">Current Firing</h2>
              <ul className="footer-links">
                <li>Cycle #{KILN_CYCLE.cycleNumber} · {KILN_CYCLE.peakTemp}</li>
                <li>{KILN_CYCLE.method}</li>
                <li>{KILN_CYCLE.woodSource}</li>
                <li>{KILN_CYCLE.location}</li>
              </ul>
            </div>

            <div>
              <h2 className="footer-col__title">Studios</h2>
              <ul className="footer-links">
                <li>Kyoto — Higashiyama-ku</li>
                <li>Wed–Sun · 09:30 – 21:00</li>
                <li>Copenhagen — Værnedamsvej 42</li>
                <li>studio@kobo-kiln.jp</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {CURRENT_YEAR} KŌBŌ Ceramic Atelier &amp; Tea Pavilion. All objects numbered by firing.</p>

            <div className="theme-switcher" role="group" aria-label="Appearance theme">
              <button
                type="button"
                className="theme-switcher__btn"
                aria-pressed={themePref === 'system'}
                onClick={() => handleSelectTheme('system')}
                title={`Follow system preference (currently ${systemScheme})`}
              >
                <Monitor size={13} aria-hidden="true" />
                <span>System ({systemScheme === 'dark' ? 'Dark' : 'Light'})</span>
              </button>
              <button
                type="button"
                className="theme-switcher__btn"
                aria-pressed={themePref === 'light'}
                onClick={() => handleSelectTheme('light')}
              >
                <Sun size={13} aria-hidden="true" />
                <span>Daylight</span>
              </button>
              <button
                type="button"
                className="theme-switcher__btn"
                aria-pressed={themePref === 'dark'}
                onClick={() => handleSelectTheme('dark')}
              >
                <Moon size={13} aria-hidden="true" />
                <span>Kiln Night</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={mobileDialogRef}
        className="kobo-dialog kobo-dialog--drawer"
        aria-labelledby="mobile-nav-title"
        {...{ closedby: 'any' }}
      >
        <div className="drawer-surface">
          <div className="drawer-header">
            <div>
              <span className="eyebrow">Directory</span>
              <h2 id="mobile-nav-title">KŌBŌ</h2>
            </div>
            <button
              type="button"
              className="icon-close-btn"
              onClick={() =>
                closeTopLayer(mobileDialogRef.current).then(() => setMobileMenuOpen(false))
              }
              aria-label="Close navigation menu"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="drawer-body">
            <nav className="mobile-nav-list" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleMobileNav(e, item.path)}
                    className={
                      isActive ? 'mobile-nav-link mobile-nav-link--active' : 'mobile-nav-link'
                    }
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                    <span className="eyebrow">{item.num}</span>
                  </a>
                );
              })}
            </nav>

            <p className="eyebrow" style={{ marginBottom: '0.4rem' }}>
              Active Kiln Release
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
              {KILN_CYCLE.season} · {KILN_CYCLE.peakTemp} {KILN_CYCLE.method}
            </p>
          </div>
        </div>
      </dialog>

      <BagDrawer />

      {/* Live region toast when adding to bag */}
      <div aria-live="polite" aria-atomic="true">
        {toastMessage && (
          <div className="studio-toast">
            <Check size={15} aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
