import { ExternalLink } from '../components/ExternalLink';
import { ExternalLinkIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { getGoods } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function GoodsPage() {
  const goods = getGoods();
  const items = goods.items ?? [];
  const hasAnyContent = Boolean(items.length > 0 || goods.shopUrl);

  usePageSeo({
    title: 'GOODS',
    description: 'shianのグッズ・頒布物情報。',
    path: '/goods',
  });

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-header__title">GOODS</h1>
        <p className="page-header__subtitle">グッズ・通販案内</p>
      </header>

      <section className="page-section" aria-label="グッズ一覧">
        {hasAnyContent ? (
          <>
            {goods.shopUrl && (
              <Reveal>
                <div className="goods-shop-bar">
                  <p className="goods-shop-bar__text">
                    作品・グッズのお取り扱いは外部ショップにて行っています。
                  </p>
                  <ExternalLink href={goods.shopUrl} className="btn btn--primary">
                    <span>{goods.shopLabel ?? 'BOOTH'}へ</span>
                    <ExternalLinkIcon size={12} />
                  </ExternalLink>
                </div>
              </Reveal>
            )}

            {items.length > 0 && (
              <ul className="goods-grid">
                {items.map((item, idx) => (
                  <li key={item.id ?? `${item.name}-${idx}`}>
                    <Reveal className="goods-card" delayMs={Math.min((idx % 3) * 50, 150)}>
                      <MediaImage
                        src={item.image}
                        alt={item.imageAlt ?? item.name}
                        ratio="square"
                        placeholderLabel="NO IMAGE"
                      />
                      <div className="goods-card__body">
                        <h2 className="goods-card__name">{item.name}</h2>
                        {item.price && <p className="goods-card__price">{item.price}</p>}
                        {item.description && (
                          <p className="goods-card__desc">{item.description}</p>
                        )}
                        {item.url && (
                          <ExternalLink
                            href={item.url}
                            className="btn goods-card__action"
                          >
                            <span>{item.linkLabel ?? '購入ページへ'}</span>
                            <ExternalLinkIcon size={12} />
                          </ExternalLink>
                        )}
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <Reveal>
            <div className="empty-state">
              <p className="empty-state__title">COMING SOON</p>
              <p className="empty-state__text">
                現在、グッズ情報は準備中です。
              </p>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
