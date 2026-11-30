import { useLanguage } from '../../../hooks/useLanguage';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Loader from '../../common/Loader/Loader';
import Button from '../../common/Button/Button';
import './Research.css';

export default function Research({ items = [], loading = false, error = '' }) {
  const { lang, t, pick } = useLanguage();

  return (
    <section className="section pf-research" id="research">
      <div className="container">
        <SectionTitle
          title={t.sections.research.title}
          subtitle={t.sections.research.subtitle}
        />

        {loading && <Loader />}
        {!loading && error && <p className="status-error">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="status-message">{t.common.empty}</p>
        )}

        <div className="stack-list">
          {items.map((item) => {
            const title = pick(item, 'title');
            const institution = pick(item, 'institution');
            const abstract = pick(item, 'abstract');
            const keywords = item[`keywords_${lang}`] || item.keywords_en || [];

            return (
              <article key={item.id} className="card pf-research-card">
                <div className="item-top">
                  <div>
                    <h3 className="item-title">{title}</h3>
                    {institution && <p className="item-org">{institution}</p>}
                  </div>
                  {item.year && <div className="item-meta">{item.year}</div>}
                </div>

                {abstract && <p className="pf-research-abstract">{abstract}</p>}

                {keywords.length > 0 && (
                  <div className="badge-list pf-research-keywords">
                    {keywords.map((kw, idx) => (
                      <span key={idx} className="badge">
                        {kw}
                      </span>
                    ))}
                  </div>
                )}

                {item.document_url && (
                  <a
                    href={item.document_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" size="sm">
                      {t.sections.research.viewDocument}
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