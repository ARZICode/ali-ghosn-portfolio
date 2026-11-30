import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import './Education.css';

export default function Education({ items = [], loading = false, error = '' }) {
  const { t, pick } = useLanguage();

  return (
    <section className="section pf-education" id="education">
      <div className="container">
        <SectionTitle
          title={t.sections.education.title}
          subtitle={t.sections.education.subtitle}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="status-message">{t.common.empty}</p>
        )}

        <div className="stack-list">
          {items.map((edu) => {
            const degree = pick(edu, 'degree');
            const field = pick(edu, 'field');
            const institution = pick(edu, 'institution');
            const description = pick(edu, 'description');

            return (
              <article key={edu.id} className="card pf-edu-card">
                <div className="item-top">
                  <div>
                    <h3 className="item-title">
                      {degree} — {field}
                    </h3>
                    <p className="item-org">{institution}</p>
                  </div>
                  <div className="item-meta">
                    {edu.start_year}
                    {edu.end_year ? ` — ${edu.end_year}` : ''}
                  </div>
                </div>
                {description && <p className="pf-edu-desc">{description}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}