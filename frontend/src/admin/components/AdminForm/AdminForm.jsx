import { useEffect, useMemo, useState } from 'react';
import './AdminForm.css';

const parseArrayField = (raw) => {
  if (Array.isArray(raw)) {
    return raw.join('\n');
  }
  if (typeof raw === 'string') {
    return raw;
  }
  return '';
};

const normalizeArrayOutput = (text) => {
  if (Array.isArray(text)) {
    return text.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(text || '')
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
};

export default function AdminForm({
  fields = [],
  initialValues = {},
  onSubmit,
  onCancel,
  submitLabel = 'Save',
  submitting = false,
  title = '',
}) {
  const [values, setValues] = useState({});
  const [error, setError] = useState('');

  const serializedFields = useMemo(
    () =>
      JSON.stringify(
        fields.map((f) => ({
          name: f.name,
          type: f.type,
          defaultValue: f.defaultValue,
        }))
      ),
    [fields]
  );

  const serializedInitial = useMemo(
    () => JSON.stringify(initialValues || {}),
    [initialValues]
  );

  useEffect(() => {
    const parsedFields = JSON.parse(serializedFields);
    const parsedInitial = JSON.parse(serializedInitial);
    const next = {};

    for (const field of parsedFields) {
      const initVal = parsedInitial[field.name];
      if (field.type === 'checkbox') {
        next[field.name] = Boolean(initVal);
      } else if (field.type === 'array') {
        next[field.name] = parseArrayField(initVal ?? field.defaultValue ?? '');
      } else if (initVal !== undefined && initVal !== null) {
        next[field.name] = String(initVal);
      } else {
        next[field.name] = field.defaultValue !== undefined ? String(field.defaultValue) : '';
      }
    }

    setValues(next);
    setError('');
  }, [serializedFields, serializedInitial]);

  const handleChange = (field, rawValue, checked) => {
    setValues((prev) => ({
      ...prev,
      [field.name]: field.type === 'checkbox' ? checked : rawValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const missing = fields.filter((field) => {
      if (!field.required) return false;
      const val = values[field.name];
      if (field.type === 'checkbox') return false;
      return val === undefined || val === null || String(val).trim() === '';
    });

    if (missing.length > 0) {
      setError(`Required fields missing: ${missing.map((f) => f.label).join(', ')}`);
      return;
    }

    const payload = {};
    for (const field of fields) {
      const val = values[field.name];

      if (field.type === 'checkbox') {
        payload[field.name] = Boolean(val);
      } else if (field.type === 'array') {
        payload[field.name] = normalizeArrayOutput(val);
      } else if (field.type === 'number') {
        if (String(val).trim() === '') {
          payload[field.name] = field.nullable ? null : undefined;
        } else {
          const num = Number(val);
          if (Number.isNaN(num)) {
            setError(`${field.label} must be a valid number`);
            return;
          }
          payload[field.name] = num;
        }
      } else if (field.type === 'date') {
        payload[field.name] = String(val).trim() === '' ? null : String(val).trim();
      } else {
        const trimmed = String(val ?? '');
        if (trimmed === '' && field.nullable) {
          payload[field.name] = null;
        } else if (trimmed !== '' || !field.omitIfEmpty) {
          payload[field.name] = trimmed;
        }
      }
    }

    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err.message || 'Failed to save changes');
    }
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit} noValidate>
      {title && <h3 className="admin-form-title">{title}</h3>}

      {error && <div className="admin-form-error">{error}</div>}

      <div className="admin-form-grid">
        {fields.map((field) => {
          const inputId = `admin-field-${field.name}`;
          const val = values[field.name];
          const spanClass = field.fullWidth ? 'admin-form-full' : '';

          if (field.type === 'checkbox') {
            return (
              <div key={field.name} className={`admin-form-group admin-form-check ${spanClass}`}>
                <label htmlFor={inputId} className="admin-checkbox-label">
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={Boolean(val)}
                    onChange={(e) => handleChange(field, e.target.value, e.target.checked)}
                  />
                  <span>{field.label}</span>
                </label>
                {field.hint && <small className="admin-form-hint">{field.hint}</small>}
              </div>
            );
          }

          if (field.type === 'select') {
            return (
              <div key={field.name} className={`admin-form-group ${spanClass}`}>
                <label htmlFor={inputId} className="admin-form-label">
                  {field.label}
                  {field.required ? ' *' : ''}
                </label>
                <select
                  id={inputId}
                  className="admin-form-control"
                  value={val ?? ''}
                  onChange={(e) => handleChange(field, e.target.value, false)}
                >
                  {(field.options || []).map((opt) => (
                    <option key={String(opt.value)} value={String(opt.value)}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {field.hint && <small className="admin-form-hint">{field.hint}</small>}
              </div>
            );
          }

          if (field.type === 'textarea' || field.type === 'array') {
            return (
              <div key={field.name} className={`admin-form-group ${spanClass}`}>
                <label htmlFor={inputId} className="admin-form-label">
                  {field.label}
                  {field.required ? ' *' : ''}
                </label>
                <textarea
                  id={inputId}
                  rows={field.rows || 3}
                  className="admin-form-control"
                  placeholder={
                    field.placeholder ||
                    (field.type === 'array' ? 'One item per line or comma-separated' : '')
                  }
                  value={val ?? ''}
                  onChange={(e) => handleChange(field, e.target.value, false)}
                />
                {field.hint && <small className="admin-form-hint">{field.hint}</small>}
              </div>
            );
          }

          return (
            <div key={field.name} className={`admin-form-group ${spanClass}`}>
              <label htmlFor={inputId} className="admin-form-label">
                {field.label}
                {field.required ? ' *' : ''}
              </label>
              <input
                id={inputId}
                type={field.type || 'text'}
                className="admin-form-control"
                placeholder={field.placeholder || ''}
                value={val ?? ''}
                onChange={(e) => handleChange(field, e.target.value, false)}
              />
              {field.hint && <small className="admin-form-hint">{field.hint}</small>}
            </div>
          );
        })}
      </div>

      <div className="admin-form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}