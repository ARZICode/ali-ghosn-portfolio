import { useLanguage } from '../../../hooks/useLanguage';
import Button from '../../common/Button/Button';
import Loader from '../../common/Loader/Loader';
import './Hero.css';

export default function Hero({ profile, loading, error }) {
  const { t, pick } = useLanguage();

  if (loading) {
    return (
      <section className="pf-hero" id="top">
        <div className="container">
          <Loader />
        </div>
      </section>
    );
  }

  if (error || !profile) {
    return (
      <section className="pf-hero" id="top">
        <div className="container">
          <p className="status-error">{error || t.common.loadError}</p>
        </div>
      </section>
    );
  }

  const fullName = profile.full_name || 'Ali Ghosn';
  const title = pick(profile, 'title', 'Analytical Chemist');
  const headline = pick(profile, 'headline', '') || pick(profile, 'tagline', '');
  const location = pick(profile, 'location', '');
  const avatarUrl = profile.profile_image_url || profile.avatar_url || '';

  return (
    <section className="pf-hero" id="top">
      <div className="container pf-hero-grid">
        <div>
          <span className="hero-eyebrow">{t.hero.eyebrow}</span>
          <h1 className="hero-title">{fullName}</h1>
          <p className="hero-role">{title}</p>
          {headline && <p className="pf-hero-headline">{headline}</p>}
          {location && <p className="pf-hero-location">{location}</p>}

          <div className="pf-hero-actions">
            <a href="#contact">
              <Button variant="primary">{t.hero.contactMe}</Button>
            </a>
            {profile.cv_url && (
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary">{t.hero.downloadCv}</Button>
              </a>
            )}
          </div>
        </div>

        <div className="pf-hero-media">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={fullName}
              className="pf-hero-avatar"
            />
          ) : (
            <div className="pf-hero-monogram" aria-hidden="true">
              {fullName
                .split(' ')
                .map((part) => part[0])
                .slice(0, 2)
                .join('')}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}