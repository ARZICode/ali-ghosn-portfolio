import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import './Achievements.css';

export default function Achievements({
  items = [],
  experiences = [],
  loading = false,
  error = '',
}) {
  const { lang, t, pick } = useLanguage();

  const derivedItems =
    items.length > 0
      ? items
      : (experiences || []).flatMap((exp) => {
          const list = exp[`achievements_${lang}`] || exp.achievements_en || [];
          const sourceLabel = pick(exp, 'company') || pick(exp, 'role');
          return list.map((text, idx) => ({
            id: `exp-${exp.id}-ach-${idx}`,
            title_en: text,
            title_fr: text,
            context_en: sourceLabel,
            context_fr: sourceLabel,
          }));
        });

  return (
    <section className="section pf-achievements" id="achievements">
      <div className="container">
        <SectionTitle
          title={
            t.sections?.achievements?.title ||
            (lang === 'fr' ? 'Réalisations' : 'Achievements')
          }
          subtitle={t.sections?.achievements?.subtitle || ''}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && derivedItems.length === 0 && (
          <p className="status-message">{t.common.empty}</p>
        )}

        <div className="two-col-grid">
          {derivedItems.map((ach) => {
            const title = pick(ach, 'title') || ach.text || '';
            const context = pick(ach, 'context') || pick(ach, 'issuer') || '';
            const description = pick(ach, 'description') || '';

            return (
              <article key={ach.id} className="card pf-ach-card">
                <span className="pf-ach-marker" aria-hidden="true">✓</span>
                <div>
                  <h3 className="pf-ach-title">{title}</h3>
                  {context && <p className="item-org pf-ach-context">{context}</p>}
                  {description && <p className="pf-ach-desc">{description}</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}