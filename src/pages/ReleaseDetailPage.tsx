import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from '../components/ExternalLink';
import { ArrowLeftIcon, ExternalLinkIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { formatDate, getReleaseBySlug } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function ReleaseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const release = getReleaseBySlug(slug);

  usePageSeo({
    title: release ? release.title : 'Not Found',
    description: release
      ? `${release.title}（${formatDate(release.releaseDate)}）の作品情報。`
      : '指定された作品ページが見つかりませんでした。',
    path: slug ? `/discography/${slug}` : '/discography',
    ogType: 'music.album',
    ogImage: release?.jacket,
  });

  if (!release) {
    return (
      <div className="container">
        <section className="page-section">
          <div className="empty-state">
            <h1 className="empty-state__title">RELEASE NOT FOUND</h1>
            <p className="empty-state__text">
              お探しの作品は見つかりませんでした。
            </p>
            <div className="empty-state__action">
              <Link to="/discography" className="btn">
                <ArrowLeftIcon size={15} />
                <span>DISCOGRAPHYへ戻る</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const hasTracks = Boolean(release.tracks && release.tracks.length > 0);
  const hasCredits = Boolean(release.credits && release.credits.length > 0);
  const hasBothSections = hasTracks && hasCredits;

  return (
    <div className="container">
      <section className="page-section">
        <div className="release-detail__back">
          <Link to="/discography" className="text-link">
            <ArrowLeftIcon size={14} />
            <span>DISCOGRAPHY</span>
          </Link>
        </div>

        <Reveal className="release-detail__hero">
          <div className="release-detail__jacket">
            <MediaImage
              src={release.jacket}
              alt={`${release.title} ジャケット`}
              ratio="square"
              placeholderLabel="NO JACKET"
              loading="eager"
            />
          </div>

          <div className="release-detail__summary">
            <time dateTime={release.releaseDate} className="release-detail__date">
              {formatDate(release.releaseDate)}
            </time>

            <h1 className="release-detail__title">{release.title}</h1>

            {release.event && (
              <dl className="release-detail__meta-list">
                <div className="release-detail__meta-row">
                  <dt className="release-detail__meta-label">頒布イベント</dt>
                  <dd className="release-detail__meta-value">{release.event}</dd>
                </div>
              </dl>
            )}

            {release.description && (
              <p className="release-detail__description">{release.description}</p>
            )}

            {(release.youtube || release.booth) && (
              <div className="release-detail__actions">
                {release.youtube && (
                  <ExternalLink href={release.youtube} className="btn btn--primary">
                    <span>YouTubeで試聴</span>
                    <ExternalLinkIcon size={12} />
                  </ExternalLink>
                )}

                {release.booth && (
                  <ExternalLink href={release.booth} className="btn">
                    <span>BOOTHで購入</span>
                    <ExternalLinkIcon size={12} />
                  </ExternalLink>
                )}
              </div>
            )}
          </div>
        </Reveal>

        {(hasTracks || hasCredits) && (
          <Reveal
            className={`release-detail__sections ${
              hasBothSections ? 'release-detail__sections--split' : ''
            }`.trim()}
            delayMs={80}
          >
            {hasTracks && (
              <section aria-labelledby="tracklist-heading">
                <h2 id="tracklist-heading" className="section-label">
                  Tracklist
                </h2>
                <ol className="track-list">
                  {release.tracks!.map((track) => (
                    <li
                      key={`${track.number}-${track.title}`}
                      className="track-list__item"
                    >
                      <div className="track-list__main">
                        <span className="track-list__num">
                          {String(track.number).padStart(2, '0')}
                        </span>
                        <span className="track-list__title">{track.title}</span>
                      </div>

                      {track.youtube && (
                        <ExternalLink
                          href={track.youtube}
                          className="track-list__link"
                          ariaLabel={`${track.title} をYouTubeで試聴`}
                        >
                          <span>YouTube</span>
                          <ExternalLinkIcon size={11} />
                        </ExternalLink>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {hasCredits && (
              <section aria-labelledby="credits-heading">
                <h2 id="credits-heading" className="section-label">
                  Credits
                </h2>
                <dl className="credit-list">
                  {release.credits!.map((credit, idx) => (
                    <div
                      key={`${credit.role}-${credit.name}-${idx}`}
                      className="credit-list__item"
                    >
                      <dt className="credit-list__role">{credit.role}</dt>
                      <dd className="credit-list__name">{credit.name}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </Reveal>
        )}
      </section>
    </div>
  );
}
