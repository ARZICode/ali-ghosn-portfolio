import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import './Skills.css';

export default function Skills({ categories = [], loading = false, error = '' }) {
  const { t, pick } = useLanguage();

  return (
    <section className="section pf-skills" id="skills">
      <div className="container">
        <SectionTitle
          title={t.sections.skills.title}
          subtitle={t.sections.skills.subtitle}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && categories.length === 0 && (
          <p className="status-message">{t.common.empty}</p>
        )}

        <div className="two-col-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="card pf-skill-cat-card">
              <h3 className="category-title">{pick(cat, 'name')}</h3>
              <div className="badge-list">
                {(cat.skills || []).map((skill) => (
                  <span key={skill.id} className="badge pf-skill-badge">
                    {pick(skill, 'name')}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}