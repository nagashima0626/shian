import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '../components/Icons';
import { usePageSeo } from '../utils/seo';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found',
    description: 'お探しのページが見つかりませんでした。',
  });

  return (
    <div className="container">
      <section className="page-section">
        <div className="empty-state">
          <h1 className="empty-state__title">404 NOT FOUND</h1>
          <p className="empty-state__text">
            お探しのページは見つかりませんでした。
          </p>
          <div className="empty-state__action">
            <Link to="/" className="btn">
              <ArrowLeftIcon size={15} />
              <span>TOPへ戻る</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
