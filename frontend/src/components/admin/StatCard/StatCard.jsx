import './StatCard.css';

export default function StatCard({
  label,
  value = 0,
  hint = '',
  onClick = null,
}) {
  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      type={onClick ? 'button' : undefined}
      className={`adm-stat-card ${onClick ? 'is-clickable' : ''}`}
      onClick={onClick || undefined}
    >
      <span className="adm-stat-label">{label}</span>
      <strong className="adm-stat-value">{value}</strong>
      {hint && <span className="adm-stat-hint">{hint}</span>}
    </Component>
  );
}