import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import './Projects.css';

export default function Projects({ items = [], loading = false, error = '' }) {
  const { t, pick } = useLanguage();

  return (
    <section className="section pf-projects" id="projects">
      <div className="container">
        <SectionTitle
          title={t.sections.projects.title}
          subtitle={t.sections.projects.subtitle}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="status-message">{t.common.empty}</p>
        )}

        <div className="two-col-grid">
          {items.map((proj) => {
            const title = pick(proj, 'title');
            const summary = pick(proj, 'summary');
            const description = pick(proj, 'description');
            const tags = Array.isArray(proj.methods_tools) ? proj.methods_tools : [];

            return (
              <article key={proj.id} className="card pf-proj-card">
                <h3 className="item-title pf-proj-title">{title}</h3>

                {summary && (
                  <div className="pf-proj-group">
                    <h4 className="pf-proj-subheading">Summary</h4>
                    <p className="pf-proj-summary">{summary}</p>
                  </div>
                )}

                {description && (
                  <div className="pf-proj-group">
                    <h4 className="pf-proj-subheading">Description</h4>
                    <p className="pf-proj-description">{description}</p>
                  </div>
                )}

                {tags.length > 0 && (
                  <div className="badge-list pf-proj-tags">
                    {tags.map((tag, idx) => (
                      <span key={idx} className="badge">
                        {tag}
                      </span>
                    ))}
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