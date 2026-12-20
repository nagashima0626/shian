import { ReleaseCard } from '../components/ReleaseCard';
import { Reveal } from '../components/Reveal';
import { getReleases } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function DiscographyPage() {
  const releases = getReleases();

  usePageSeo({
    title: 'DISCOGRAPHY',
    description: 'shianのリリース作品一覧。',
    path: '/discography',
  });

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-header__title">DISCOGRAPHY</h1>
        <p className="page-header__subtitle">リリース作品</p>
      </header>

      <section className="page-section" aria-label="作品一覧">
        {releases.length > 0 ? (
          <ul className="discography-grid">
            {releases.map((release, idx) => (
              <li key={release.slug}>
                <Reveal delayMs={Math.min((idx % 3) * 50, 150)}>
                  <ReleaseCard release={release} />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal>
            <div className="empty-state">
              <p className="empty-state__title">COMING SOON</p>
              <p className="empty-state__text">
                現在、作品情報は準備中です。
              </p>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
