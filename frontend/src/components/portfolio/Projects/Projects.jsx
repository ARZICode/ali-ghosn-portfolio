import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import Button from '../../common/Button/Button';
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
            const summary = pick(proj, 'summary') || pick(proj, 'description');
            const tags = Array.isArray(proj.methods_tools) ? proj.methods_tools : [];
            const externalLink = proj.live_url || proj.repo_url || proj.url;

            return (
              <article key={proj.id} className="card pf-proj-card">
                {proj.image_url && (
                  <img
                    src={proj.image_url}
                    alt={title}
                    className="pf-proj-thumb"
                  />
                )}

                <h3 className="item-title pf-proj-title">{title}</h3>
                {summary && <p className="pf-proj-summary">{summary}</p>}

                {tags.length > 0 && (
                  <div className="badge-list pf-proj-tags">
                    {tags.map((tag, idx) => (
                      <span key={idx} className="badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {externalLink && (
                  <a
                    href={externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" size="sm">
                      {t.sections.projects.viewDetails}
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