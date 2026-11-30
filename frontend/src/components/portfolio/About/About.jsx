import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import './About.css';

export default function About({ profile, loading, error }) {
  const { t, pick } = useLanguage();

  const bio = profile ? pick(profile, 'bio', '') : '';
  const summary = profile ? pick(profile, 'summary', '') : '';
  const bodyText = bio || summary;

  return (
    <section className="section pf-about" id="about">
      <div className="container">
        <SectionTitle
          title={t.sections?.about?.title || (t.hero?.eyebrow === 'Portfolio Chimie Analytique' ? 'À Propos' : 'About')}
          subtitle={t.sections?.about?.subtitle || ''}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && !bodyText && (
          <p className="status-message">{t.common.empty}</p>
        )}

        {!loading && !error && bodyText && (
          <div className="card pf-about-card">
            <p className="pf-about-text">{bodyText}</p>
            {(profile?.email || profile?.phone || pick(profile, 'location', '')) && (
              <div className="pf-about-meta">
                {pick(profile, 'location', '') && (
                  <span className="badge">{pick(profile, 'location', '')}</span>
                )}
                {profile?.email && (
                  <span className="badge">{profile.email}</span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}