import { useRef, useState } from 'react';
import { ArrowUpRight, CircleAlert, CircleCheck, Info, Mail, Send } from 'lucide-react';
import { contact, profile } from '../data/content';
import CopyEmailButton from '../components/CopyEmailButton';
import GithubIcon from '../components/GithubIcon';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const EMPTY = { name: '', email: '', message: '' };
const FIELDS = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field, value) {
  const trimmed = value.trim();

  if (field === 'name') {
    if (!trimmed) return 'Please enter your name.';
    if (trimmed.length < 2) return 'Please enter at least 2 characters.';
  }

  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Please enter a valid email address, like name@example.com.';
    }
  }

  if (field === 'message') {
    if (!trimmed) return 'Please write a short message.';
    if (trimmed.length < 10) return 'Please write at least 10 characters.';
  }

  return '';
}

function validateAll(values) {
  return Object.fromEntries(FIELDS.map((field) => [field, validateField(field, values[field])]));
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [mailtoHref, setMailtoHref] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const fieldRefs = { name: nameRef, email: emailRef, message: messageRef };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setMailtoHref('');

    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateAll(values);
    const firstInvalid = FIELDS.find((field) => nextErrors[field]);

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (firstInvalid) {
      setMailtoHref('');
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    const senderName = values.name.trim();
    const senderEmail = values.email.trim();
    const subject = encodeURIComponent(`Portfolio message from ${senderName}`);
    const body = encodeURIComponent(
      `Hi Kashif,\n\n${values.message.trim()}\n\n— ${senderName}\n${senderEmail}`,
    );
    const href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setMailtoHref(href);

    // Hand the message to the visitor's email app. Nothing is sent by this page.
    window.location.href = href;
  };

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    className: 'field__control',
    'aria-required': 'true',
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          index="05"
          label={contact.eyebrow}
          titleLead={contact.titleLead}
          titleAccent={contact.titleAccent}
          description={contact.description}
          titleId="contact-title"
        />

        <div className="contact__grid">
          <div className="contact__cards">
            <Reveal className="contact-card">
              <div className="contact-card__head">
                <span className="contact-card__icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="contact-card__label">Email</p>
                  <h3 className="contact-card__title">Say hello</h3>
                </div>
              </div>
              <div className="contact-card__row">
                <a className="contact-card__value" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <CopyEmailButton email={profile.email} />
              </div>
            </Reveal>

            <Reveal className="contact-card" delay={90}>
              <div className="contact-card__head">
                <span className="contact-card__icon" aria-hidden="true">
                  <GithubIcon size={18} />
                </span>
                <div>
                  <p className="contact-card__label">GitHub</p>
                  <h3 className="contact-card__title">See what I&apos;m building</h3>
                </div>
              </div>
              <div className="contact-card__row">
                <a
                  className="contact-card__value"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.githubLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  className="icon-btn icon-btn--sm"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open GitHub profile in a new tab"
                  title="Open GitHub profile"
                >
                  <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal className="contact-aside" delay={160}>
              <p>
                Prefer a direct email? Write to{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a> and I&apos;ll reply as soon
                as I can.
              </p>
            </Reveal>
          </div>

          <Reveal as="div" className="contact-form-wrap" delay={100}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__grid">
                <div className="field">
                  <label className="field__label" htmlFor="contact-name">
                    Name <span>Required</span>
                  </label>
                  <input
                    {...fieldProps('name')}
                    ref={nameRef}
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                  {errors.name && (
                    <p className="field__error" id="contact-name-error">
                      <CircleAlert size={14} strokeWidth={2} aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="contact-email">
                    Email <span>Required</span>
                  </label>
                  <input
                    {...fieldProps('email')}
                    ref={emailRef}
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    inputMode="email"
                  />
                  {errors.email && (
                    <p className="field__error" id="contact-email-error">
                      <CircleAlert size={14} strokeWidth={2} aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field field--full">
                  <label className="field__label" htmlFor="contact-message">
                    Message <span>Required</span>
                  </label>
                  <textarea
                    {...fieldProps('message')}
                    ref={messageRef}
                    rows={6}
                    placeholder="Tell me a little about your idea, question or feedback."
                  />
                  {errors.message && (
                    <p className="field__error" id="contact-message-error">
                      <CircleAlert size={14} strokeWidth={2} aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <p className="contact-form__disclaimer">
                <Info size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>
                  This form does not send messages to a server. It opens your email app with your
                  message ready to review and send.
                </span>
              </p>

              <div className="contact-form__actions">
                <button type="submit" className="btn btn--primary">
                  Open email app
                  <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                </button>
              </div>

              {mailtoHref && (
                <div className="form-status" role="status">
                  <span className="form-status__icon" aria-hidden="true">
                    <CircleCheck size={19} strokeWidth={1.9} />
                  </span>
                  <div>
                    <p className="form-status__title">Your email app should open now.</p>
                    <p className="form-status__text">
                      Nothing was sent from this page. Review the message in your email app and
                      press send there. If nothing opened, use the link below.
                    </p>
                    <a className="form-status__link" href={mailtoHref}>
                      Open the email app again
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
