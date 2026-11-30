import { useEffect } from 'react';
import './Modal.css';

export default function Modal({
  open = false,
  title = '',
  onClose,
  children,
  footer = null,
  maxWidth = 560,
}) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="ui-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
      onClick={() => {
        if (onClose) onClose();
      }}
    >
      <div
        className="ui-modal-panel"
        style={{ maxWidth: `${maxWidth}px` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ui-modal-header">
          {title && <h3 className="ui-modal-title">{title}</h3>}
          {onClose && (
            <button
              type="button"
              className="ui-modal-close"
              aria-label="Close modal"
              onClick={onClose}
            >
              ×
            </button>
          )}
        </div>

        <div className="ui-modal-body">{children}</div>

        {footer && <div className="ui-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}