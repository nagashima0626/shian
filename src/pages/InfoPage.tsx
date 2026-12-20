import { ExternalLink } from '../components/ExternalLink';
import { ExternalLinkIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { formatDate, getInfoList } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function InfoPage() {
  const infoList = getInfoList();

  usePageSeo({
    title: 'INFO',
    description: 'shianの活動情報・イベント参加情報。',
    path: '/info',
  });

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-header__title">INFO</h1>
        <p className="page-header__subtitle">活動情報・イベント参加情報</p>
      </header>

      <section className="page-section" aria-label="お知らせ一覧">
        {infoList.length > 0 ? (
          <ul className="info-list">
            {infoList.map((item, idx) => (
              <li key={item.id ?? `${item.date}-${idx}`}>
                <Reveal className="info-item" delayMs={Math.min(idx * 45, 180)}>
                  <div className="info-item__meta">
                    <time dateTime={item.date} className="info-item__date">
                      {formatDate(item.date)}
                    </time>
                  </div>

                  <div className="info-item__content">
                    <h2 className="info-item__title">{item.title}</h2>
                    {item.body && <p className="info-item__body">{item.body}</p>}

                    {item.image && (
                      <div className="info-item__image">
                        <MediaImage
                          src={item.image}
                          alt={item.imageAlt ?? item.title}
                          ratio="landscape"
                          placeholderLabel="IMAGE"
                        />
                      </div>
                    )}

                    {item.link && (
                      <ExternalLink href={item.link} className="text-link info-item__link">
                        <span>{item.linkLabel ?? '関連リンクを見る'}</span>
                        <ExternalLinkIcon size={12} />
                      </ExternalLink>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal>
            <div className="empty-state">
              <p className="empty-state__title">NO INFORMATION</p>
              <p className="empty-state__text">
                現在掲載されている活動情報はありません。
              </p>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
