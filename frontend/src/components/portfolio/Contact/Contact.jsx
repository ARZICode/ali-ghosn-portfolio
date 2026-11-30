import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../../../hooks/useLanguage';
import { portfolioApi } from '../../../services/api';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import Button from '../../common/Button/Button';
import './Contact.css';

function ContactIcon({ name }) {
  if (name === 'email') {
    return (
      <svg
        className="pf-contact-icon"
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  }

  if (name === 'phone') {
    return (
      <svg
        className="pf-contact-icon"
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    );
  }

  if (name === 'location') {
    return (
      <svg
        className="pf-contact-icon"
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }

  if (name === 'linkedin') {
    return (
      <svg
        className="pf-contact-icon"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  return (
    <svg
      className="pf-contact-icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

const sendViaEmailJs = async (payload) => {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

  if (!publicKey || !serviceId || !templateId) {
    return { skipped: true };
  }

  const resolvedSubject = payload.subject || 'Portfolio Contact Message';

  return emailjs.send(
    serviceId,
    templateId,
    {
      name: payload.sender_name,
      from_name: payload.sender_name,
      sender_name: payload.sender_name,
      email: payload.sender_email,
      from_email: payload.sender_email,
      sender_email: payload.sender_email,
      reply_to: payload.sender_email,
      to_email: payload.recipient_email || 'ghosnali65@gmail.com',
      title: resolvedSubject,
      subject: resolvedSubject,
      message: payload.message,
      language: (payload.language || 'en').toUpperCase(),
    },
    { publicKey }
  );
};

export default function Contact({ profile = null }) {
  const { lang, t, pick } = useLanguage();
  const [form, setForm] = useState({
    sender_name: '',
    sender_email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!form.sender_name.trim() || !form.sender_email.trim() || !form.message.trim()) {
      setFeedback({ type: 'error', text: t.sections.contact.requiredError });
      return;
    }

    const payload = {
      sender_name: form.sender_name.trim(),
      sender_email: form.sender_email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
      recipient_email: profile?.email || '',
      language: lang,
    };

    setSubmitting(true);
    try {
      await Promise.all([
        portfolioApi.sendMessage(payload),
        sendViaEmailJs(payload),
      ]);

      setForm({ sender_name: '', sender_email: '', subject: '', message: '' });
      setFeedback({ type: 'success', text: t.sections.contact.successMsg });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || t.sections.contact.errorMsg });
    } finally {
      setSubmitting(false);
    }
  };

  const location = profile ? pick(profile, 'location', '') : '';
  const linkedInLabel =
    lang === 'fr' ? 'Se connecter sur LinkedIn' : 'Connect on LinkedIn';

  return (
    <section className="section pf-contact" id="contact">
      <div className="container">
        <SectionTitle
          title={t.sections.contact.title}
          subtitle={t.sections.contact.subtitle}
        />

        <div className="contact-grid">
          <div className="card pf-contact-info">
            {profile?.email && (
              <div className="pf-contact-row">
                <ContactIcon name="email" />
                <div>
                  <strong>{t.sections.contact.directEmail}:</strong>{' '}
                  <a href={`mailto:${profile.email}`} className="pf-contact-inline-link">
                    {profile.email}
                  </a>
                </div>
              </div>
            )}

            {profile?.phone && (
              <div className="pf-contact-row">
                <ContactIcon name="phone" />
                <div>
                  <strong>{t.sections.contact.phone}:</strong>{' '}
                  <a href={`tel:${profile.phone}`} className="pf-contact-inline-link">
                    {profile.phone}
                  </a>
                </div>
              </div>
            )}

            {location && (
              <div className="pf-contact-row">
                <ContactIcon name="location" />
                <div>
                  <strong>{t.sections.contact.location}:</strong> {location}
                </div>
              </div>
            )}

            <div className="pf-contact-cta-group">
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-linkedin-btn"
                >
                  <ContactIcon name="linkedin" />
                  <span>{linkedInLabel}</span>
                </a>
              )}

              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="pf-email-action-btn"
                >
                  <ContactIcon name="email" />
                  <span>{t.sections.contact.directEmail}</span>
                </a>
              )}
            </div>

            {profile?.orcid_url && (
              <p className="pf-contact-link-row">
                <a
                  href={profile.orcid_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pf-contact-orcid-link"
                >
                  <ContactIcon name="orcid" />
                  <span>ORCID</span>
                </a>
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="card" noValidate>
            <div className="form-group">
              <label htmlFor="pf_sender_name" className="form-label">
                {t.sections.contact.name} *
              </label>
              <input
                id="pf_sender_name"
                name="sender_name"
                type="text"
                className="form-control"
                value={form.sender_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="pf_sender_email" className="form-label">
                {t.sections.contact.email} *
              </label>
              <input
                id="pf_sender_email"
                name="sender_email"
                type="email"
                className="form-control"
                value={form.sender_email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="pf_subject" className="form-label">
                {t.sections.contact.subject}
              </label>
              <input
                id="pf_subject"
                name="subject"
                type="text"
                className="form-control"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="pf_message" className="form-label">
                {t.sections.contact.message} *
              </label>
              <textarea
                id="pf_message"
                name="message"
                rows={4}
                className="form-control"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {feedback && (
              <div
                className={
                  feedback.type === 'success' ? 'status-success' : 'status-error'
                }
              >
                {feedback.text}
              </div>
            )}

            <div className="pf-contact-submit">
              <Button type="submit" variant="primary" disabled={submitting}>
                <ContactIcon name="email" />
                <span>{submitting ? t.sections.contact.sending : t.sections.contact.send}</span>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}