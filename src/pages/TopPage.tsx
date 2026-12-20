import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { formatDate, getLatestRelease, getSiteConfig } from '../utils/content';
import { usePageSeo } from '../utils/seo';

const GUIDE_LINKS = [
  {
    to: '/info',
    title: 'INFO',
    description: '活動情報・イベント参加情報',
  },
  {
    to: '/biography',
    title: 'BIOGRAPHY',
    description: 'プロフィール・ユニット紹介',
  },
  {
    to: '/contact',
    title: 'CONTACT',
    description: 'お問い合わせ・各種窓口',
  },
];

export function TopPage() {
  const config = getSiteConfig();
  const latestRelease = getLatestRelease();

  usePageSeo({
    path: '/',
    ogType: 'website',
    ogImage: latestRelease?.jacket ?? config.keyvisual?.image,
  });

  return (
    <>
      <section className="top-hero" aria-labelledby="latest-release-heading">
        <div className="container">
          {config.keyvisual?.image && (
            <Reveal className="top-hero__keyvisual">
              <MediaImage
                src={config.keyvisual.image}
                alt={config.keyvisual.alt ?? config.siteName}
                ratio="wide"
                placeholderLabel={config.siteName}
                loading="eager"
              />
            </Reveal>
          )}

          <div className="top-hero__eyebrow">
            <span id="latest-release-heading" className="section-label">
              Latest Release
            </span>
            <Link to="/discography" className="text-link">
              <span>DISCOGRAPHY</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          {latestRelease ? (
            <Reveal className="latest-release">
              <Link
                to={`/discography/${latestRelease.slug}`}
                className="latest-release__media"
                aria-label={`${latestRelease.title} の詳細を見る`}
              >
                <MediaImage
                  src={latestRelease.jacket}
                  alt={`${latestRelease.title} ジャケット`}
                  ratio="square"
                  placeholderLabel="NO JACKET"
                  loading="eager"
                />
              </Link>

              <div className="latest-release__info">
                <time dateTime={latestRelease.releaseDate} className="latest-release__date">
                  {formatDate(latestRelease.releaseDate)}
                </time>

                <h1 className="latest-release__title">{latestRelease.title}</h1>

                {latestRelease.event && (
                  <p className="latest-release__event">{latestRelease.event}</p>
                )}

                <div className="latest-release__actions">
                  <Link
                    to={`/discography/${latestRelease.slug}`}
                    className="btn btn--primary"
                  >
                    <span>作品詳細</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                  <Link to="/discography" className="text-link">
                    <span>一覧を見る</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          ) : (
            <Reveal className="latest-release--empty">
              <div className="latest-release__media">
                <MediaImage
                  ratio="square"
                  placeholderLabel={config.siteName}
                  alt={`${config.siteName} リリース準備中`}
                />
              </div>

              <div className="latest-release__info">
                <h1 className="latest-release__title">{config.siteName}</h1>
                <p className="latest-release--empty__text">
                  現在、最新リリース情報は準備中です。
                </p>
                <div className="latest-release__actions">
                  <Link to="/discography" className="btn">
                    <span>DISCOGRAPHY</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="top-links" aria-label="ページ案内">
        <div className="container">
          <Reveal>
            <div className="top-links__grid">
              {GUIDE_LINKS.map((item) => (
                <Link key={item.to} to={item.to} className="top-link-card">
                  <div className="top-link-card__header">
                    <span className="top-link-card__title">{item.title}</span>
                    <ArrowRightIcon size={18} className="top-link-card__arrow" />
                  </div>
                  <p className="top-link-card__desc">{item.description}</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
