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
