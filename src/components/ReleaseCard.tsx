import { Link } from 'react-router-dom';
import { formatDate } from '../utils/content';
import type { ReleaseItem } from '../utils/types';
import { MediaImage } from './MediaImage';

interface ReleaseCardProps {
  release: ReleaseItem;
}

export function ReleaseCard({ release }: ReleaseCardProps) {
  return (
    <Link to={`/discography/${release.slug}`} className="release-card">
      <MediaImage
        src={release.jacket}
        alt={`${release.title} ジャケット`}
        ratio="square"
        placeholderLabel="NO JACKET"
        className="release-card__media"
      />
      <div className="release-card__body">
        <time dateTime={release.releaseDate} className="release-card__date">
          {formatDate(release.releaseDate)}
        </time>
        <h2 className="release-card__title">{release.title}</h2>
      </div>
    </Link>
  );
}
