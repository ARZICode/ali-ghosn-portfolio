import './SectionTitle.css';

export default function SectionTitle({
  eyebrow = '',
  title,
  subtitle = '',
  align = 'left',
}) {
  return (
    <div className={`ui-section-title ui-section-title--${align}`}>
      {eyebrow && <span className="ui-section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}