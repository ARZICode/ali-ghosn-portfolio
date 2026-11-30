import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import './Experience.css';

const formatYearMonth = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr).slice(0, 10);
  return d.toISOString().slice(0, 7);
};

const toListItems = (raw) => {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    return raw
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export default function Experience({ items = [], loading = false, error = '' }) {
  const { lang, t, pick } = useLanguage();

  return (
    <section className="section pf-experience" id="experience">
      <div className="container">
        <SectionTitle
          title={t.sections.experience.title}
          subtitle={t.sections.experience.subtitle}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="status-message">{t.common.empty}</p>
        )}

        <div className="stack-list">
          {items.map((exp) => {
            const role = pick(exp, 'role');
            const company = pick(exp, 'company');
            const location = pick(exp, 'location');
            const responsibilities = toListItems(
              exp[`responsibilities_${lang}`] ?? exp.responsibilities_en
            );
            const achievements = toListItems(
              exp[`achievements_${lang}`] ?? exp.achievements_en
            );
            const startLabel = formatYearMonth(exp.start_date);
            const endLabel = exp.is_current
              ? t.sections.experience.present
              : formatYearMonth(exp.end_date);

            return (
              <article key={exp.id} className="card pf-exp-card">
                <div className="item-top">
                  <div>
                    <h3 className="item-title">{role}</h3>
                    <p className="item-org">{company}</p>
                  </div>
                  <div className="item-meta">
                    <div>
                      {startLabel}
                      {endLabel ? ` — ${endLabel}` : ''}
                    </div>
                    {location && <div>{location}</div>}
                  </div>
                </div>

                {responsibilities.length > 0 && (
                  <div className="pf-exp-group">
                    <h4 className="pf-exp-subheading">
                      {t.sections.experience.responsibilities}
                    </h4>
                    <ul className="bullet-list">
                      {responsibilities.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {achievements.length > 0 && (
                  <div className="pf-exp-group">
                    <h4 className="pf-exp-subheading">
                      {t.sections.experience.achievements}
                    </h4>
                    <ul className="bullet-list">
                      {achievements.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}