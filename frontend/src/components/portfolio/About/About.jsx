import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import './About.css';

export default function About({ profile, loading, error }) {
  const { t, pick } = useLanguage();

  const bio = profile ? pick(profile, 'bio', '') : '';
  const summary = profile ? pick(profile, 'summary', '') : '';
  const bodyText = bio || summary;

  const lines = bodyText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const [leadParagraph, ...highlightItems] = lines;
  const isFrench = t.hero?.eyebrow === 'Portfolio Chimie Analytique';

  return (
    <section className="section pf-about" id="about">
      <div className="container">
        <SectionTitle
          title={t.sections?.about?.title || (isFrench ? 'À Propos' : 'About')}
          subtitle={t.sections?.about?.subtitle || ''}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && !bodyText && (
          <p className="status-message">{t.common.empty}</p>
        )}

        {!loading && !error && bodyText && (
          <div className="card pf-about-card">
            {leadParagraph && <p className="pf-about-lead">{leadParagraph}</p>}

            {highlightItems.length > 0 && (
              <>
                <div className="pf-about-label">
                  {isFrench ? 'DOMAINES CLÉS' : 'CORE FOCUS AREAS'}
                </div>
                <ul className="pf-about-highlights">
                  {highlightItems.map((item, idx) => (
                    <li key={idx}>{item.replace(/^[-•*]\s*/, '')}</li>
                  ))}
                </ul>
              </>
            )}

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