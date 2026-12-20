import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getSiteConfig } from '../utils/content';
import { ExternalLink } from './ExternalLink';
import { ArrowRightIcon } from './Icons';

const NAV_ITEMS = [
  { to: '/', label: 'TOP', end: true },
  { to: '/info', label: 'INFO' },
  { to: '/discography', label: 'DISCOGRAPHY' },
  { to: '/biography', label: 'BIOGRAPHY' },
  { to: '/goods', label: 'GOODS' },
  { to: '/contact', label: 'CONTACT' },
];

export function Header() {
  const config = getSiteConfig();
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    setLogoError(false);
  }, [config.logo.image]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const showLogoImage = Boolean(config.logo.image && !logoError);

  return (
    <>
      <header
        className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${
          isMenuOpen ? 'is-menu-open' : ''
        }`.trim()}
      >
        <div className="site-header__inner">
          <Link
            to="/"
            className="site-logo"
            aria-label={`${config.siteName} トップページへ`}
            onClick={() => setIsMenuOpen(false)}
          >
            {showLogoImage ? (
              <img
                src={config.logo.image}
                alt={config.logo.alt ?? config.siteName}
                className="site-logo__image"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span>{config.logo.text}</span>
            )}
          </Link>

          <nav className="site-nav" aria-label="メインナビゲーション">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `site-nav__link ${isActive ? 'is-active' : ''}`.trim()
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className={`menu-toggle ${isMenuOpen ? 'is-open' : ''}`.trim()}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="menu-toggle__box" aria-hidden="true">
              <span className="menu-toggle__line" />
              <span className="menu-toggle__line" />
              <span className="menu-toggle__line" />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${isMenuOpen ? 'is-open' : ''}`.trim()}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="スマートフォン用ナビゲーション">
          <ul className="mobile-menu__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `mobile-menu__link ${isActive ? 'is-active' : ''}`.trim()
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRightIcon size={16} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {config.socialLinks && config.socialLinks.length > 0 && (
          <div className="mobile-menu__social" aria-label="SNSリンク">
            {config.socialLinks.map((social) => (
              <ExternalLink
                key={`${social.label}-${social.url}`}
                href={social.url}
                className="mobile-menu__social-link"
              >
                {social.label}
              </ExternalLink>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
