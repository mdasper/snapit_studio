import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import CtaFooter from '../components/sections/CtaFooter';

const serviceOptions = [
  'Photography',
  'Videography',
  'Reels Production',
  'Event Coverage',
  'Other Services',
];

const budgetRanges = [
  '₹1 Lakh – ₹3 Lakhs',
  '₹3 Lakhs – ₹8 Lakhs',
  '₹8 Lakhs – ₹20 Lakhs',
  '₹20 Lakhs+',
  'Custom Enterprise',
];

const inputStyle = {
  width: '100%',
  minHeight: '52px',
  padding: '0.85rem 1.25rem',
  borderRadius: '0.85rem',
  backgroundColor: 'rgba(16,40,44,0.85)',
  border: '1px solid rgba(107,149,153,0.3)',
  color: 'var(--cloud)',
  fontFamily: 'var(--font-body)',
  fontSize: '0.95rem',
  outline: 'none',
  transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
  boxSizing: 'border-box',
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: serviceOptions[0],
    budget: budgetRanges[1],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focused, setFocused] = useState('');

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name or brand.';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      errs.email = 'Please provide a valid email address.';
    if (!formData.message.trim() || formData.message.length < 15)
      errs.message = 'Please share at least a short brief about your project.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const field = (name) => ({
    ...inputStyle,
    borderColor: focused === name ? 'var(--yellow)' : errors[name] ? '#f87171' : 'rgba(107,149,153,0.3)',
  });

  return (
    <div style={{ width: '100%', backgroundColor: 'var(--deep)' }}>
      <main
        id="main-content"
        style={{
          minHeight: '100vh',
          paddingTop: '8rem',
          paddingBottom: '4rem',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {/* Header - FULL WIDTH */}
        {/* Two-column centered layout: Left = Contact Info (5 cols), Right = Form Card (7 cols) */}
        <div
          style={{
            width: '100%',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 clamp(1.25rem, 4vw, 3rem) clamp(4rem, 8vh, 6rem)',
            boxSizing: 'border-box',
          }}
        >
          <div className="contact-layout-grid">
            {/* LEFT: Contact Info Panel */}
            <aside
              className="contact-info-panel"
              style={{
                position: 'relative',
                borderRadius: '1.5rem',
                padding: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                background: 'linear-gradient(145deg, rgba(27,67,72,0.55), rgba(16,40,44,0.85))',
                border: '1px solid rgba(107,149,153,0.28)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '2rem',
                overflow: 'hidden',
                boxSizing: 'border-box',
              }}
            >
              {/* Subtle radial glow */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-20%',
                  right: '-20%',
                  width: '260px',
                  height: '260px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(242,211,79,0.08) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--yellow)',
                    fontWeight: 700,
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}
                >
                  Direct Channels
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                    color: 'var(--cloud)',
                    margin: '0 0 1.75rem',
                  }}
                >
                  Contact Info
                </h2>

                <div className="contact-info-items">
                  {/* Email */}
                  <div className="contact-info-row">
                    <span className="contact-info-icon" aria-hidden="true">✉️</span>
                    <div>
                      <span className="contact-info-label">Email</span>
                      <a href={`mailto:${siteConfig.email}`} className="contact-info-value contact-info-link">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="contact-info-row">
                    <span className="contact-info-icon" aria-hidden="true">📞</span>
                    <div>
                      <span className="contact-info-label">Phone</span>
                      <a href={`tel:${siteConfig.phone}`} className="contact-info-value contact-info-link">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="contact-info-row">
                    <span className="contact-info-icon" aria-hidden="true">🕒</span>
                    <div>
                      <span className="contact-info-label">Office Hours</span>
                      <span className="contact-info-value">10 AM – 7 PM</span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="contact-info-row">
                    <span className="contact-info-icon" aria-hidden="true">📍</span>
                    <div>
                      <span className="contact-info-label">Location</span>
                      <span className="contact-info-value">Tamil Nadu</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Icons + WhatsApp Button aligned to left edge */}
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(107,149,153,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="contact-social-btn"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href={siteConfig.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="contact-social-btn"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                    </svg>
                  </a>
                </div>

                <div>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=Hi%20SNAPIT%20STUDIOZ,%20I'd%20like%20to%20discuss%20a%20project`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      minHeight: '46px',
                      padding: '0.65rem 1.4rem',
                      borderRadius: '100px',
                      backgroundColor: '#25D366',
                      color: '#072a15',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(37,211,102,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <span>💬</span>
                    <span>Chat on WhatsApp ↗</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* RIGHT: Premium Form Card */}
            <div className="contact-form-card">
              <div aria-live="polite">
                {isSubmitted ? (
                  <div
                    style={{
                      padding: 'clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 3vw, 2.5rem)',
                      borderRadius: '1.25rem',
                      border: '1px solid rgba(242,211,79,0.45)',
                      backgroundColor: 'rgba(16,40,44,0.65)',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '3.25rem', marginBottom: '1rem' }}>🎬</div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'var(--yellow)', marginBottom: '0.85rem' }}>
                      Slate Received!
                    </h2>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.7, color: 'var(--cloud)', maxWidth: '480px', margin: '0 auto 2rem' }}>
                      Thank you for contacting SNAPIT STUDIOZ. Our executive producer has received your brief and will respond within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', service: serviceOptions[0], budget: budgetRanges[1], message: '' });
                      }}
                      style={{
                        minHeight: '48px',
                        padding: '0.85rem 2rem',
                        borderRadius: '100px',
                        border: '1px solid var(--teal)',
                        background: 'transparent',
                        color: 'var(--cloud)',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {/* Name + Email */}
                    <div className="contact-form-row-2">
                      <FormGroup id="contact-name" label="Name / Company *" error={errors.name}>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          onFocus={() => setFocused('name')}
                          onBlur={() => setFocused('')}
                          placeholder="e.g. Priya Sharma / Aurum"
                          style={field('name')}
                        />
                      </FormGroup>
                      <FormGroup id="contact-email" label="Email Address *" error={errors.email}>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          onFocus={() => setFocused('email')}
                          onBlur={() => setFocused('')}
                          placeholder="priya@domain.com"
                          style={field('email')}
                        />
                      </FormGroup>
                    </div>

                    {/* Phone + Service / Project Type */}
                    <div className="contact-form-row-2">
                      <FormGroup id="contact-phone" label="Phone (Optional)">
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          onFocus={() => setFocused('phone')}
                          onBlur={() => setFocused('')}
                          placeholder="+91 63791 83262"
                          style={field('phone')}
                        />
                      </FormGroup>
                      <FormGroup id="contact-service" label="Service / Project Type">
                        <select
                          id="contact-service"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          onFocus={() => setFocused('service')}
                          onBlur={() => setFocused('')}
                          style={{ ...field('service'), cursor: 'pointer' }}
                        >
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt} style={{ backgroundColor: 'var(--deep)' }}>{opt}</option>
                          ))}
                        </select>
                      </FormGroup>
                    </div>

                    {/* Budget */}
                    <div style={{ marginBottom: '1.25rem' }}>
                      <FormGroup id="contact-budget" label="Estimated Budget Range">
                        <select
                          id="contact-budget"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          onFocus={() => setFocused('budget')}
                          onBlur={() => setFocused('')}
                          style={{ ...field('budget'), cursor: 'pointer' }}
                        >
                          {budgetRanges.map((b) => (
                            <option key={b} value={b} style={{ backgroundColor: 'var(--deep)' }}>{b}</option>
                          ))}
                        </select>
                      </FormGroup>
                    </div>

                    {/* Message */}
                    <div style={{ marginBottom: '1.75rem' }}>
                      <FormGroup id="contact-message" label="Project Brief & Story Arc *" error={errors.message}>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          onFocus={() => setFocused('message')}
                          onBlur={() => setFocused('')}
                          placeholder="Tell us about the narrative, location, mood, or specific deliverables you require..."
                          style={{ ...field('message'), minHeight: '140px', resize: 'vertical', lineHeight: 1.6 }}
                        />
                      </FormGroup>
                    </div>

                    {/* Full-width Gold Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        width: '100%',
                        minHeight: '54px',
                        padding: '1rem 2rem',
                        borderRadius: '100px',
                        backgroundColor: 'var(--yellow)',
                        color: 'var(--deep)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        border: 'none',
                        cursor: isSubmitting ? 'wait' : 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem',
                        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                        boxShadow: '0 8px 25px rgba(242,211,79,0.28)',
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 12px 32px rgba(242,211,79,0.42)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(242,211,79,0.28)';
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <span
                            style={{
                              width: '16px',
                              height: '16px',
                              borderRadius: '50%',
                              border: '2px solid var(--deep)',
                              borderTopColor: 'transparent',
                              display: 'inline-block',
                              animation: 'spin 0.6s linear infinite',
                            }}
                          />
                          Transmitting...
                        </>
                      ) : (
                        <>Transmit Brief →</>
                      )}
                    </button>

                    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        <style>{`
          .contact-layout-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
            align-items: stretch;
          }
          @media (min-width: 1024px) {
            .contact-layout-grid {
              grid-template-columns: 5fr 7fr;
              gap: 2.25rem;
            }
          }
          .contact-info-items {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          @media (min-width: 640px) and (max-width: 1023px) {
            .contact-info-items {
              grid-template-columns: repeat(2, 1fr);
            }
          }
          .contact-info-row {
            display: flex;
            align-items: flex-start;
            gap: 0.9rem;
          }
          .contact-info-icon {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            background: rgba(242,211,79,0.1);
            border: 1px solid rgba(242,211,79,0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1rem;
            flex-shrink: 0;
          }
          .contact-info-label {
            display: block;
            font-family: var(--font-body);
            font-size: 0.68rem;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: var(--teal);
            font-weight: 700;
            margin-bottom: 0.2rem;
          }
          .contact-info-value {
            display: block;
            font-family: var(--font-body);
            font-size: 0.94rem;
            font-weight: 600;
            color: var(--cloud);
            text-decoration: none;
            word-break: break-word;
          }
          .contact-info-link:hover {
            color: var(--yellow);
          }
          .contact-social-btn {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 1px solid rgba(107,149,153,0.35);
            background-color: rgba(16,40,44,0.65);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--cloud);
            text-decoration: none;
            transition: all 0.25s ease;
          }
          .contact-social-btn:hover {
            color: var(--deep);
            background-color: var(--yellow);
            border-color: var(--yellow);
            box-shadow: 0 0 18px rgba(242,211,79,0.35);
            transform: translateY(-2px);
          }
          .contact-form-card {
            padding: clamp(1.75rem, 3.5vw, 2.5rem);
            border-radius: 1.5rem;
            border: 1px solid rgba(107,149,153,0.28);
            background: linear-gradient(145deg, rgba(27,67,72,0.65), rgba(16,40,44,0.88));
            backdrop-filter: blur(12px);
            box-shadow: 0 24px 60px rgba(0,0,0,0.4), 0 0 40px rgba(242,211,79,0.04);
            box-sizing: border-box;
          }
          .contact-form-row-2 {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.25rem;
            margin-bottom: 1.25rem;
          }
          @media (min-width: 640px) {
            .contact-form-row-2 {
              grid-template-columns: repeat(2, 1fr);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .contact-social-btn {
              transition: none !important;
              transform: none !important;
            }
          }
        `}</style>
      </main>

      {/* Directory Footer (showCta={false} since user is already on contact form) */}
      <CtaFooter showCta={false} />
    </div>
  );
}

/* Sub-components */
function FormGroup({ id, label, error, children }) {
  return (
    <div>
      <label
        style={{
          display: 'block',
          fontFamily: 'var(--font-body)',
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--yellow)',
          marginBottom: '0.6rem',
          fontWeight: 700,
        }}
      >
        {label}
      </label>
      {children}
      {error && (
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: '#f87171', marginTop: '0.4rem', margin: '0.4rem 0 0' }}>
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessState({ name, email, onReset }) {
  return (
    <div
      style={{
        padding: 'clamp(2.5rem, 5vw, 4.5rem)',
        borderRadius: '1.75rem',
        border: '1px solid rgba(242,211,79,0.4)',
        backgroundColor: 'var(--mid)',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: '5.5rem',
          height: '5.5rem',
          borderRadius: '50%',
          backgroundColor: 'var(--yellow)',
          color: 'var(--deep)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.2rem',
          fontWeight: 900,
          margin: '0 auto 1.75rem',
          boxShadow: '0 8px 32px rgba(242,211,79,0.4)',
        }}
      >
        ✓
      </div>
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.72rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--yellow)',
          display: 'block',
          marginBottom: '0.6rem',
          fontWeight: 700,
        }}
      >
        SCENE RECORDED // SLATE #01
      </span>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
          color: 'var(--cloud)',
          marginBottom: '1rem',
        }}
      >
        Brief Received, {name}!
      </h2>
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1rem',
          lineHeight: 1.75,
          color: 'var(--teal)',
          maxWidth: '32rem',
          margin: '0 auto 2.5rem',
        }}
      >
        Our creative directors are already reviewing your project parameters. Expect a direct transmission at{' '}
        <strong style={{ color: 'var(--cloud)' }}>{email}</strong> within one working day.
      </p>
      <button
        onClick={onReset}
        style={{
          padding: '0.75rem 1.8rem',
          borderRadius: '100px',
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          border: '1px solid rgba(107,149,153,0.3)',
          color: 'var(--cloud)',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          transition: 'all 0.25s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--yellow)';
          e.currentTarget.style.color = 'var(--yellow)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(107,149,153,0.3)';
          e.currentTarget.style.color = 'var(--cloud)';
        }}
      >
        Send Another Inquiry ↺
      </button>
    </div>
  );
}
