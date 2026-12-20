import { Link } from 'react-router-dom';
import { getSiteConfig } from '../utils/content';
import { ExternalLink } from './ExternalLink';
import { ExternalLinkIcon } from './Icons';

const FOOTER_LINKS = [
  { to: '/', label: 'TOP' },
  { to: '/info', label: 'INFO' },
  { to: '/discography', label: 'DISCOGRAPHY' },
  { to: '/biography', label: 'BIOGRAPHY' },
  { to: '/goods', label: 'GOODS' },
  { to: '/contact', label: 'CONTACT' },
];

export function Footer() {
  const config = getSiteConfig();
  const socialLinks = config.socialLinks ?? [];

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <Link to="/" className="site-footer__brand">
            {config.siteName}
          </Link>

          <nav className="site-footer__nav" aria-label="フッターナビゲーション">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="site-footer__nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          {socialLinks.length > 0 ? (
            <ul className="site-footer__social" aria-label="SNSリンク">
              {socialLinks.map((social) => (
                <li key={`${social.label}-${social.url}`}>
                  <ExternalLink
                    href={social.url}
                    className="site-footer__social-link"
                  >
                    <span>{social.label}</span>
                    <ExternalLinkIcon size={11} />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          ) : (
            <div />
          )}

          <p className="site-footer__copy">&copy; {config.copyrightOwner}</p>
        </div>
      </div>
    </footer>
  );
}
