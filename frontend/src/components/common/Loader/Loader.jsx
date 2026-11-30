import { useLanguage } from '../../../hooks/useLanguage';
import './Loader.css';

export default function Loader({ label = '', compact = false }) {
  const { t } = useLanguage();
  const displayText = label || t.common.loading;

  return (
    <div
      className={`ui-loader ${compact ? 'ui-loader--compact' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="ui-loader-spinner" aria-hidden="true" />
      <span className="ui-loader-text">{displayText}</span>
    </div>
  );
}