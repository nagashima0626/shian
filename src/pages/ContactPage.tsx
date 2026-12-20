import { ExternalLink } from '../components/ExternalLink';
import { ExternalLinkIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { getSiteConfig } from '../utils/content';
import { usePageSeo } from '../utils/seo';

function isValidEmailFormat(value: string | undefined): value is string {
  if (!value) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactPage() {
  const config = getSiteConfig();
  const email = isValidEmailFormat(config.contact.email) ? config.contact.email : undefined;
  const socialLinks = config.socialLinks ?? [];
  const formEnabled = Boolean(config.contact.formEnabled);
  const note = config.contact.note;

  const hasContactMethod = Boolean(email || socialLinks.length > 0 || formEnabled);

  usePageSeo({
    title: 'CONTACT',
    description: 'shianへのお問い合わせ窓口。',
    path: '/contact',
  });

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-header__title">CONTACT</h1>
        <p className="page-header__subtitle">お問い合わせ</p>
      </header>

      <section className="page-section" aria-label="お問い合わせ情報">
        {hasContactMethod ? (
          <div className="contact-layout">
            {email && (
              <Reveal className="contact-block">
                <h2 className="contact-block__label">E-MAIL</h2>
                <a href={`mailto:${email}`} className="contact-block__value">
                  {email}
                </a>
                {note && <p className="contact-block__note">{note}</p>}
              </Reveal>
            )}

            {!email && note && (
              <Reveal className="contact-block">
                <p className="contact-block__note">{note}</p>
              </Reveal>
            )}

            {socialLinks.length > 0 && (
              <Reveal className="contact-block" delayMs={60}>
                <h2 className="contact-block__label">SNS</h2>
                <ul className="contact-social-list">
                  {socialLinks.map((social) => (
                    <li key={`${social.label}-${social.url}`}>
                      <ExternalLink
                        href={social.url}
                        className="contact-social-link"
                      >
                        <span>{social.label}</span>
                        <ExternalLinkIcon size={13} />
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {formEnabled && (
              <Reveal className="contact-block" delayMs={120}>
                <h2 className="contact-block__label">FORM</h2>
                <form
                  name={config.contact.formName ?? 'contact'}
                  method="POST"
                  data-netlify="true"
                  className="contact-form"
                >
                  <input
                    type="hidden"
                    name="form-name"
                    value={config.contact.formName ?? 'contact'}
                  />

                  <div className="contact-form__field">
                    <label htmlFor="contact-name" className="contact-form__label">
                      お名前
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      className="contact-form__input"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="contact-email" className="contact-form__label">
                      メールアドレス
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      className="contact-form__input"
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="contact-message" className="contact-form__label">
                      お問い合わせ内容
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      className="contact-form__textarea"
                    />
                  </div>

                  <div>
                    <button type="submit" className="btn btn--primary">
                      <span>送信する</span>
                    </button>
                  </div>
                </form>
              </Reveal>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="empty-state">
              <p className="empty-state__title">PREPARING</p>
              <p className="empty-state__text">
                {note ?? '現在、お問い合わせ窓口は準備中です。'}
              </p>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
