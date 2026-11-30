import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { validateLoginForm } from '../../utils/validators';
import LanguageSwitcher from '../../components/common/LanguageSwitcher/LanguageSwitcher';
import Button from '../../components/common/Button/Button';
import './AdminLoginPage.css';

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || '/ag-portal-9x2';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, login, loading } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to={ADMIN_BASE} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validation = validateLoginForm({ email, password });
    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      setError(firstError);
      return;
    }

    try {
      await login({ email: email.trim(), password });
      navigate(ADMIN_BASE, { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-topbar">
        <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
          ← {t.admin.viewPortfolio}
        </Button>
        <LanguageSwitcher />
      </div>

      <div className="admin-login-card">
        <span className="hero-eyebrow">{t.admin.consoleTitle}</span>
        <h1 className="admin-login-title">{t.admin.loginTitle}</h1>
        <p className="admin-login-subtitle">{t.admin.loginSubtitle}</p>

        {error && <div className="status-error admin-login-error">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="admin_email" className="form-label">
              {t.admin.emailLabel}
            </label>
            <input
              id="admin_email"
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin_password" className="form-label">
              {t.admin.passwordLabel}
            </label>
            <input
              id="admin_password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="admin-login-submit"
          >
            {loading ? t.admin.signingIn : t.admin.signIn}
          </Button>
        </form>
      </div>
    </div>
  );
}