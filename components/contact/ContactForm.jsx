'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle, AlertCircle } from 'lucide-react';
import SectionLabel from '@/components/ui/SectionLabel';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  locality: 'Patia / Infocity',
  projectType: 'Home & Duplex Interiors',
  budget: '₹ 12.5L – 28L',
  message: '',
  company: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === 'name' && trimmed.length < 2) {
    return 'Please enter your full name (at least 2 characters).';
  }
  if (name === 'email' && !EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  if (name === 'phone' && trimmed.replace(/\D/g, '').length < 10) {
    return 'Please enter a 10-digit phone or WhatsApp number.';
  }
  return '';
}

function buildWhatsAppUrl(data) {
  const lines = [
    'Hi Clay and Bricks, I would like a Bhubaneswar interior consultation:',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Locality: ${data.locality}`,
    `Scope: ${data.projectType}`,
    `Budget: ${data.budget}`,
    data.message ? `Details: ${data.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/918867355661?text=${encodeURIComponent(lines)}`;
}

const inputStyle = {
  width: '100%',
  background: '#161513',
  border: '1px solid rgba(242,237,232,0.18)',
  borderRadius: '2px',
  color: 'var(--off-white)',
  fontFamily: 'var(--font-sans)',
  fontSize: 'max(1rem, 1em)',
  lineHeight: 1.5,
  padding: '12px 14px',
  minHeight: '48px',
};

const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.78rem',
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'rgba(242,237,232,0.82)',
  marginBottom: '6px',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', deliveredBy: '', error: '' });

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
    }
  };

  const handleBlur = (field) => () => {
    if (!formData[field]) return;
    const msg = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      phone: validateField('phone', formData.phone),
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      return;
    }

    setStatus({ state: 'submitting', deliveredBy: '', error: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setStatus({
          state: 'error',
          deliveredBy: '',
          error: json.error || 'Could not submit inquiry. Please send directly on WhatsApp.',
        });
        return;
      }

      if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: 'contact_form_submit',
          projectType: formData.projectType,
          locality: formData.locality,
          budget: formData.budget,
        });
      }

      setStatus({ state: 'submitted', deliveredBy: json.deliveredBy || 'email', error: '' });
    } catch {
      setStatus({
        state: 'error',
        deliveredBy: '',
        error: 'Network issue while sending. Use the WhatsApp button below to reach our studio instantly.',
      });
    }
  };

  const whatsAppHref = buildWhatsAppUrl(formData);

  return (
    <div style={{ background: 'var(--charcoal)', paddingBottom: 'clamp(24px, 4vh, 48px)' }}>
      <div style={{ marginBottom: 'clamp(28px, 4vh, 40px)' }}>
        <SectionLabel number="01" label="Bhubaneswar Consultation" color="var(--terracotta)" />
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.1rem, 4.2vw, 3.8rem)',
            fontWeight: 300,
            color: 'var(--off-white)',
            marginTop: '14px',
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
          }}
        >
          Book Your{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>Studio Visit &amp; Quote.</em>
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.96rem',
            color: 'rgba(242,237,232,0.74)',
            marginTop: '12px',
            lineHeight: 1.65,
            maxWidth: '560px',
          }}
        >
          Share your Bhubaneswar flat, villa, or commercial details below for a measured site survey and itemized estimate within 7 working days.
        </p>
      </div>

      {status.state === 'submitted' ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            background: 'var(--charcoal-light)',
            border: '1px solid rgba(184,151,90,0.35)',
            padding: 'clamp(28px, 4vh, 48px)',
            borderRadius: '4px',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'rgba(184,151,90,0.16)',
              color: 'var(--gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
            }}
          >
            <Check size={24} aria-hidden="true" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--off-white)', marginBottom: '10px', fontWeight: 300 }}>
            {status.deliveredBy === 'whatsapp_fallback'
              ? 'Inquiry Ready — Send via WhatsApp.'
              : 'Inquiry Received.'}
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.94rem', color: 'rgba(242,237,232,0.78)', lineHeight: 1.68, maxWidth: '480px', marginBottom: '24px' }}>
            {status.deliveredBy === 'whatsapp_fallback'
              ? 'Email transport is not enabled on this host yet. Click below to send your pre-filled inquiry straight to our Bhubaneswar studio on WhatsApp for an immediate response.'
              : 'Our Bhubaneswar design team has received your project brief and will reach out within 24 business hours. Want a faster callback? Share it on WhatsApp below.'}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--gold)',
                color: 'var(--charcoal)',
                padding: '13px 22px',
                minHeight: '48px',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.82rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Send Details on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setFormData(INITIAL_FORM);
                setErrors({});
                setStatus({ state: 'idle', deliveredBy: '', error: '' });
              }}
              style={{
                background: 'transparent',
                border: '1px solid rgba(242,237,232,0.22)',
                color: 'var(--off-white)',
                padding: '13px 20px',
                minHeight: '48px',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Submit Another Brief
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate aria-label="Bhubaneswar consultation booking form" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Honeypot field hidden from screen readers and keyboard focus */}
          <div
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
          >
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.company}
              onChange={handleChange('company')}
            />
          </div>

          <div>
            <label htmlFor="contact-name" style={labelStyle}>
              Full Name <span aria-hidden="true" style={{ color: 'var(--gold)' }}>*</span>
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={formData.name}
              onChange={handleChange('name')}
              onBlur={handleBlur('name')}
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              style={{
                ...inputStyle,
                borderColor: errors.name ? '#ef4444' : 'rgba(242,237,232,0.18)',
              }}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" style={{ fontSize: '0.8rem', color: '#fca5a5', marginTop: '6px' }}>
                {errors.name}
              </p>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '20px',
            }}
          >
            <div>
              <label htmlFor="contact-email" style={labelStyle}>
                Email Address <span aria-hidden="true" style={{ color: 'var(--gold)' }}>*</span>
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={formData.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                style={{
                  ...inputStyle,
                  borderColor: errors.email ? '#ef4444' : 'rgba(242,237,232,0.18)',
                }}
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" style={{ fontSize: '0.8rem', color: '#fca5a5', marginTop: '6px' }}>
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-phone" style={labelStyle}>
                Phone / WhatsApp <span aria-hidden="true" style={{ color: 'var(--gold)' }}>*</span>
              </label>
              <input
                ref={phoneRef}
                id="contact-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                enterKeyHint="next"
                value={formData.phone}
                onChange={handleChange('phone')}
                onBlur={handleBlur('phone')}
                aria-invalid={errors.phone ? 'true' : undefined}
                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                style={{
                  ...inputStyle,
                  borderColor: errors.phone ? '#ef4444' : 'rgba(242,237,232,0.18)',
                }}
              />
              {errors.phone && (
                <p id="contact-phone-error" role="alert" style={{ fontSize: '0.8rem', color: '#fca5a5', marginTop: '6px' }}>
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              gap: '20px',
            }}
          >
            <div>
              <label htmlFor="contact-locality" style={labelStyle}>
                Bhubaneswar Area
              </label>
              <select
                id="contact-locality"
                name="locality"
                value={formData.locality}
                onChange={handleChange('locality')}
                style={inputStyle}
              >
                <option value="Patia / Infocity">Patia / Infocity</option>
                <option value="Saheed Nagar">Saheed Nagar</option>
                <option value="Jayadev Vihar">Jayadev Vihar</option>
                <option value="Nayapalli">Nayapalli</option>
                <option value="Chandrasekharpur">Chandrasekharpur</option>
                <option value="Shree Vihar">Shree Vihar</option>
                <option value="Khandagiri / Jagamara">Khandagiri / Jagamara</option>
                <option value="Jharpada / Rasulgarh">Jharpada / Rasulgarh</option>
                <option value="Patharagadia / Kalinga Nagar">Patharagadia / Kalinga Nagar</option>
                <option value="Other Bhubaneswar Area">Other Bhubaneswar Area</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-scope" style={labelStyle}>
                Scope of Work
              </label>
              <select
                id="contact-scope"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange('projectType')}
                style={inputStyle}
              >
                <option value="Home & Duplex Interiors">Home &amp; Duplex Interiors</option>
                <option value="Modular Kitchen">Modular Kitchen</option>
                <option value="Architecture & Civil Build">Architecture &amp; Civil Build</option>
                <option value="Commercial & Office Interiors">Commercial &amp; Office Interiors</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-budget" style={labelStyle}>
                Estimated Budget
              </label>
              <select
                id="contact-budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange('budget')}
                style={inputStyle}
              >
                <option value="₹ 5.5L – 12.5L">₹ 5.5L – ₹ 12.5L (2 BHK / Kitchen)</option>
                <option value="₹ 12.5L – 28L">₹ 12.5L – ₹ 28L (3 BHK Turnkey)</option>
                <option value="₹ 28L – 75L">₹ 28L – ₹ 75L (Duplex / Villa)</option>
                <option value="₹ 75L+">₹ 75L+ (Full Estate / Commercial)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" style={labelStyle}>
              Floor Plan / Property Details
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              enterKeyHint="done"
              placeholder="e.g., 3 BHK apartment at Laxmi Imperial, possession in August"
              value={formData.message}
              onChange={handleChange('message')}
              style={{ ...inputStyle, minHeight: '96px', resize: 'vertical' }}
            />
          </div>

          {status.state === 'error' && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 14px',
                background: 'rgba(239,68,68,0.12)',
                border: '1px solid rgba(239,68,68,0.38)',
                borderRadius: '2px',
                color: '#fecaca',
                fontSize: '0.88rem',
              }}
            >
              <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
              <span>{status.error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={status.state === 'submitting'}
              data-cursor-expand
              style={{
                background: 'var(--gold)',
                border: '1px solid var(--gold)',
                padding: '14px 28px',
                minHeight: '48px',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.84rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--charcoal)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                cursor: status.state === 'submitting' ? 'wait' : 'pointer',
                opacity: status.state === 'submitting' ? 0.75 : 1,
              }}
            >
              <span>{status.state === 'submitting' ? 'Submitting...' : 'Request Free Estimate'}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>

            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-expand
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid rgba(242,237,232,0.24)',
                color: 'var(--off-white)',
                padding: '14px 22px',
                minHeight: '48px',
                borderRadius: '2px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.82rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <MessageCircle size={15} color="var(--gold)" aria-hidden="true" />
              <span>WhatsApp Directly</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
