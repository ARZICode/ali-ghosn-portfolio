import Button from '../../common/Button/Button';
import './Header.css';

export default function Header({
  title = '',
  subtitle = '',
  actionLabel = '',
  onAction = null,
  actionVariant = 'primary',
  children = null,
}) {
  return (
    <div className="adm-header">
      <div className="adm-header-text">
        <h2 className="adm-header-title">{title}</h2>
        {subtitle && <p className="adm-header-subtitle">{subtitle}</p>}
      </div>

      <div className="adm-header-controls">
        {children}
        {actionLabel && onAction && (
          <Button variant={actionVariant} size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}