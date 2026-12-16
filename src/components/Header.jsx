import { useEffect, useRef } from 'react';
import { MOBILE_ITEMS, NAV_ITEMS } from '../data/content.js';
import Icon, { Brand } from './Icon.jsx';

export default function Header({ scrolled, activeSection, menuOpen, setMenuOpen }) {
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    document.body.classList.toggle('no-scroll', menuOpen);

    if (menuOpen) {
      const firstLink = menuRef.current?.querySelector('.mobile-menu__link');
      const timer = window.setTimeout(() => firstLink?.focus({ preventScroll: true }), 140);
      return () => {
        window.clearTimeout(timer);
        document.body.classList.remove('menu-open', 'no-scroll');
      };
    }

    document.body.classList.remove('menu-open', 'no-scroll');
    return undefined;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
      }
    };
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <a className="skip-link" href="#inicio">Saltar al contenido principal</a>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="siteHeader">
        <div className="container header__inner">
          <Brand onClick={() => setMenuOpen(false)} />

          <nav className="nav" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav__link${active ? ' is-active' : ''}`}
                  data-nav={item.id}
                  aria-current={active ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header__actions">
            <a href="#conservacion" className="btn btn--gold btn--sm header__cta">
              Quiero ayudar
              <Icon name="i-arrow" />
            </a>
            <button
              ref={toggleRef}
              className="menu-toggle"
              id="menuToggle"
              type="button"
              aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        id="mobileMenu"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-menu__nav" aria-label="Navegación móvil">
          {MOBILE_ITEMS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-menu__link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span> {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <p>Cada huella cuenta. Cada bosque importa.</p>
          <a
            href="#conservacion"
            className="btn btn--gold"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Asumir un compromiso <Icon name="i-arrow" />
          </a>
        </div>
        <svg className="mobile-menu__leaf" viewBox="0 0 300 300" aria-hidden="true">
          <path d="M20 280C30 150 100 60 280 20c10 150-70 250-200 250" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M20 280C90 190 150 130 250 60M80 200c30-5 50-25 60-55M120 160c30 0 55-15 75-45" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
    </>
  );
}
