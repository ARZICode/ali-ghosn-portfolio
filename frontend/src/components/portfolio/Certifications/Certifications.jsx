import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import Button from '../../common/Button/Button';
import './Certifications.css';

export default function Certifications({ items = [], loading = false, error = '' }) {
  const { t, pick } = useLanguage();

  return (
    <section className="section pf-certifications" id="certifications">
      <div className="container">
        <SectionTitle
          title={t.sections.certifications.title}
          subtitle={t.sections.certifications.subtitle}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="status-message">{t.common.empty}</p>
        )}

        <div className="two-col-grid">
          {items.map((cert) => {
            const title = pick(cert, 'title');
            const issuer = pick(cert, 'issuer');
            const description = pick(cert, 'description');

            return (
              <article key={cert.id} className="card pf-cert-card">
                <div className="item-top">
                  <div>
                    <h3 className="item-title">{title}</h3>
                    <p className="item-org">{issuer}</p>
                  </div>
                  {cert.issue_date && (
                    <div className="item-meta">
                      {String(cert.issue_date).slice(0, 10)}
                    </div>
                  )}
                </div>

                {description && <p className="pf-cert-desc">{description}</p>}

                {cert.credential_id && (
                  <p className="pf-cert-id">
                    {t.sections.certifications.credentialId}: {cert.credential_id}
                  </p>
                )}

                {cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" size="sm">
                      {t.sections.certifications.verifyLink}
                    </Button>
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}