import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { getBiography } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function BiographyPage() {
  const biography = getBiography();
  const hasContent = Boolean(
    biography.image ||
      biography.summary ||
      (biography.sections && biography.sections.length > 0) ||
      (biography.members && biography.members.length > 0),
  );

  usePageSeo({
    title: 'BIOGRAPHY',
    description: 'shianのプロフィール・活動理念。',
    path: '/biography',
  });

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-header__title">BIOGRAPHY</h1>
        <p className="page-header__subtitle">プロフィール</p>
      </header>

      <section className="page-section" aria-label="プロフィール">
        {hasContent ? (
          <div className="bio-content">
            {biography.image && (
              <Reveal className="bio-image">
                <MediaImage
                  src={biography.image}
                  alt={biography.imageAlt ?? 'shian'}
                  ratio="landscape"
                  placeholderLabel="shian"
                />
              </Reveal>
            )}

            {biography.summary && (
              <Reveal>
                <p className="bio-summary">{biography.summary}</p>
              </Reveal>
            )}

            {biography.sections &&
              biography.sections.map((section, idx) => (
                <Reveal
                  key={`${section.heading ?? 'section'}-${idx}`}
                  className="bio-section"
                  delayMs={Math.min(idx * 50, 150)}
                >
                  {section.heading && (
                    <h2 className="bio-section__heading">{section.heading}</h2>
                  )}
                  {section.body && <p className="bio-section__body">{section.body}</p>}
                </Reveal>
              ))}

            {biography.members && biography.members.length > 0 && (
              <Reveal className="bio-members">
                <h2 className="section-label">Members</h2>
                <div className="bio-members__grid">
                  {biography.members.map((member, idx) => (
                    <div key={`${member.name}-${idx}`} className="bio-member">
                      <h3 className="bio-member__name">{member.name}</h3>
                      {member.role && <p className="bio-member__role">{member.role}</p>}
                      {member.bio && <p className="bio-member__bio">{member.bio}</p>}
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="empty-state">
              <p className="empty-state__title">PREPARING</p>
              <p className="empty-state__text">
                現在、プロフィール情報は準備中です。
              </p>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
