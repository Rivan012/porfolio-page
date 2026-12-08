import { useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import type { PortfolioConfig } from '../types/portfolio';

interface ContactSectionProps {
  config: PortfolioConfig;
}

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  topic: 'Pengembangan Aplikasi Web',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Masukkan nama Anda agar mudah dihubungi kembali.';
  }
  const emailTrimmed = values.email.trim();
  if (!emailTrimmed) {
    errors.email = 'Masukkan alamat email yang dapat dibalas.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Format email belum valid (contoh: nama@contoh-domain.id).';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Tuliskan ringkasan kebutuhan minimal 10 karakter.';
  }
  return errors;
}

export function ContactSection({ config }: ContactSectionProps) {
  const [copyStatus, setCopyStatus] = useState('');
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormValues | null>(null);

  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);
  const { ref: sectionRef, revealState } = useReveal<HTMLElement>();

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(config.contactEmail);
      } else {
        throw new Error('Clipboard API tidak tersedia');
      }
      setCopyStatus('Alamat email disalin ke papan klip.');
    } catch {
      setCopyStatus(
        `Salin manual alamat berikut: ${config.contactEmail}`,
      );
    }
  }

  function handleFieldChange<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(values);
    const errorKeys = Object.keys(validationErrors) as (keyof FormValues)[];

    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      setSubmitState('idle');
      requestAnimationFrame(() => {
        if (validationErrors.name) {
          nameInputRef.current?.focus();
        } else if (validationErrors.email) {
          emailInputRef.current?.focus();
        } else if (validationErrors.message) {
          messageInputRef.current?.focus();
        } else {
          errorSummaryRef.current?.focus();
        }
      });
      return;
    }

    setErrors({});
    setSubmitState('submitting');
    const snapshot = { ...values };
    setSubmittedSnapshot(snapshot);
    setSubmitState('sent');
    setValues(INITIAL_VALUES);
  }

  const errorCount = Object.keys(errors).length;

  const mailtoHref = submittedSnapshot
    ? `mailto:${config.contactEmail}?subject=${encodeURIComponent(
        `[${submittedSnapshot.topic}] Pesan dari ${submittedSnapshot.name}`,
      )}&body=${encodeURIComponent(
        `Nama: ${submittedSnapshot.name}\nEmail balasan: ${submittedSnapshot.email}\n\n${submittedSnapshot.message}`,
      )}`
    : `mailto:${config.contactEmail}`;

  return (
    <section
      ref={sectionRef}
      data-reveal={revealState}
      id="kontak"
      className="section"
      aria-labelledby="heading-kontak"
    >
      <div className="container contact-grid">
        <div className="contact-info">
          <div>
            <p className="section-kicker">03 / KORESPONDENSI</p>
            <h2 id="heading-kontak" className="section-title">
              Hubungi untuk proyek atau kolaborasi
            </h2>
          </div>

          <div className="contact-card">
            <span className="mono-meta">EMAIL &amp; ALAMAT</span>
            <p className="contact-email-text">{config.contactEmail}</p>
            <p className="mono-meta">{config.contactAddress}</p>
            <p className="about-paragraph">{config.contactEmailNote}</p>

            <div className="contact-actions-inline">
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                Salin alamat email
              </button>
              <a href={`mailto:${config.contactEmail}`} className="btn btn-primary">
                Buka aplikasi email
              </a>
            </div>

            <p className="status-feedback" role="status" aria-live="polite">
              {copyStatus}
            </p>
          </div>

          <div>
            <h3 className="subsection-heading">Profil lain</h3>
            <ul className="social-list">
              {config.socialSlots.map((slot) => (
                <li key={slot.label} className="social-item">
                  <span className="social-label">{slot.label}</span>
                  {slot.url.trim() ? (
                    <a
                      href={slot.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                    >
                      Buka {slot.label}
                    </a>
                  ) : (
                    <span className="social-placeholder">{slot.placeholderNote}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="contact-form-panel">
          {submitState === 'sent' && submittedSnapshot ? (
            <div className="success-banner" role="status" aria-live="polite">
              <h3 className="success-banner-title">Draf pesan siap dikirim</h3>
              <p className="about-paragraph">
                Formulir pada starter frontend ini memvalidasi dan menyiapkan draf pesan Anda secara lokal tanpa mengirim ke server eksternal. Gunakan tombol di bawah untuk membuka draf di aplikasi email Anda.
              </p>
              <p className="mono-meta">
                Pengirim: {submittedSnapshot.name} ({submittedSnapshot.email}) | Topik:{' '}
                {submittedSnapshot.topic}
              </p>
              <div className="contact-actions-inline">
                <a href={mailtoHref} className="btn btn-primary">
                  Kirim lewat aplikasi email
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSubmitState('idle');
                    setSubmittedSnapshot(null);
                  }}
                >
                  Tulis pesan baru
                </button>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div
                ref={errorSummaryRef}
                tabIndex={-1}
                role="alert"
                className="alert-banner"
                hidden={errorCount === 0}
              >
                Terdapat {errorCount} kolom yang perlu dilengkapi sebelum melanjutkan.
              </div>

              <div className="form-field">
                <label htmlFor="contact-name" className="field-label">
                  Nama Anda
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className={`text-input ${errors.name ? 'input-invalid' : ''}`}
                  placeholder="Nama lengkap Anda"
                  value={values.name}
                  onChange={(event) => handleFieldChange('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && (
                  <p id="error-name" className="field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="field-label">
                  Alamat Email
                </label>
                <input
                  ref={emailInputRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={`text-input ${errors.email ? 'input-invalid' : ''}`}
                  placeholder="nama@contoh-domain.id"
                  value={values.email}
                  onChange={(event) => handleFieldChange('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <p id="error-email" className="field-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic" className="field-label">
                  Keperluan Proyek
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  className="select-input"
                  value={values.topic}
                  onChange={(event) => handleFieldChange('topic', event.target.value)}
                >
                  <option value="Pengembangan Aplikasi Web">Pengembangan Aplikasi Web</option>
                  <option value="Desain Sistem & Komponen">Desain Sistem &amp; Komponen</option>
                  <option value="Audit Aksesibilitas & Performa">
                    Audit Aksesibilitas &amp; Performa
                  </option>
                  <option value="Kolaborasi Lainnya">Kolaborasi Lainnya</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="field-label">
                  Pesan
                </label>
                <textarea
                  ref={messageInputRef}
                  id="contact-message"
                  name="message"
                  className={`textarea-input ${errors.message ? 'input-invalid' : ''}`}
                  placeholder="Ceritakan lingkup proyek, jadwal kerja, atau hal yang ingin didiskusikan..."
                  value={values.message}
                  onChange={(event) => handleFieldChange('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <p id="error-message" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitState === 'submitting'}
                >
                  {submitState === 'submitting' ? 'Menyiapkan draf...' : 'Siapkan draf pesan'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
