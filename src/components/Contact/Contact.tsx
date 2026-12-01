import { useState, useRef, type FormEvent } from 'react';
import { SITE_INFO } from '../../data/site';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import { sendContactEmail } from '../../services/emailService';
import styles from './Contact.module.css';

interface FormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_FORM: FormData = {
  name: '',
  email: '',
  service: 'Portfolio Inquiry',
  message: '',
};

export function Contact() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  useGsapScroll(sectionRef, {
    selector: '[data-reveal-col]',
    y: 55,
    scale: 0.97,
    duration: 0.9,
    stagger: 0.16,
    start: 'top 85%',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Frontend validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const result = await sendContactEmail(formData);

      if (result.success) {
        setStatus('success');
        setFormData(INITIAL_FORM);
      } else {
        setStatus('error');
        setErrorMessage(
          result.message ||
            'Something went wrong. Please try again or reach out directly via WhatsApp/Email.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Something went wrong. Please try again or reach out directly via WhatsApp/Email.'
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-heading"
    >
      <div className={styles.inner}>
        {/* Left Column: Direct Info & Editorial Intro */}
        <div className={styles.content} data-reveal-col>
          <span className={styles.label}>Get in Touch</span>

          <h2 id="contact-heading" className={styles.heading}>
            Have a project in mind?
            <span className={styles.subHeading}>Let's build something meaningful.</span>
          </h2>

          <p className={styles.description}>
            Available for WordPress development, custom theme projects, Elementor Pro builds,
            WooCommerce storefronts, and clean frontend implementation. Fill out the form or
            reach out directly.
          </p>

          <div className={styles.contactDetails}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Direct Email</span>
              <a href={SITE_INFO.mailto} className={styles.detailValueLink}>
                {SITE_INFO.email}
              </a>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>WhatsApp</span>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.detailValueLink}
              >
                +92 320 2052434
              </a>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Location</span>
              <span className={styles.detailValue}>{SITE_INFO.location}</span>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Availability</span>
              <span className={styles.detailValue}>Open for freelance &amp; contracts</span>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Response Time</span>
              <span className={styles.detailValue}>Usually within 24 hours</span>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Profiles</span>
              <div className={styles.socialLinks}>
                <a
                  href={SITE_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Owais Adam on LinkedIn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SITE_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Owais Adam on GitHub"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Contact Form */}
        <div className={styles.formWrapper} data-reveal-col>
          {status === 'success' ? (
            <div className={styles.successState} role="alert">
              <div className={styles.successIconBox}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className={styles.successTitle}>Message Sent Successfully</h3>
              <p className={styles.successDesc}>
                Thank you for getting in touch! Your message has been recorded and I will respond to you shortly at your email address.
              </p>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={() => setStatus('idle')}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.formRowTwo}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-name" className={styles.fieldLabel}>
                    Your Name <span className={styles.requiredMark}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className={styles.input}
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-email" className={styles.fieldLabel}>
                    Email Address <span className={styles.requiredMark}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@example.com"
                    className={styles.input}
                    disabled={status === 'submitting'}
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-message" className={styles.fieldLabel}>
                  Project Details <span className={styles.requiredMark}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, goals, or timeline..."
                  className={styles.textarea}
                  disabled={status === 'submitting'}
                />
              </div>

              {status === 'error' && errorMessage && (
                <div className={styles.errorBanner} role="alert">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status === 'submitting'}
              >
                <span>{status === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
                {status === 'submitting' ? (
                  <span className={styles.loadingSpinner} aria-hidden="true" />
                ) : (
                  <svg
                    className={styles.btnArrow}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8H13M13 8L8.75 3.75M13 8L8.75 12.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
