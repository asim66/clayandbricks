import { NextResponse } from 'next/server';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot spam trap
    if (sanitizeText(body.company, 100)) {
      return NextResponse.json({ ok: true, deliveredBy: 'filtered' });
    }

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const locality = sanitizeText(body.locality, 120) || 'Bhubaneswar';
    const projectType = sanitizeText(body.projectType, 120) || 'Home & Duplex Interiors';
    const budget = sanitizeText(body.budget, 80) || 'Not specified';
    const message = sanitizeText(body.message, 2000);

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid 10-digit phone or WhatsApp number.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'hi.clayandbricks@gmail.com';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Clay and Bricks <onboarding@resend.dev>';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendApiKey) {
      const textBody = [
        'New Consultation Inquiry — Clay and Bricks (Bhubaneswar)',
        '',
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Email: ${email}`,
        `Bhubaneswar Locality: ${locality}`,
        `Scope of Work: ${projectType}`,
        `Estimated Budget: ${budget}`,
        `Project Notes: ${message || 'None provided'}`,
      ].join('\n');

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `New Bhubaneswar Inquiry: ${projectType} (${locality}) — ${name}`,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Email delivery is temporarily unavailable. Please use the WhatsApp button below.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, deliveredBy: 'email' });
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'clayandbricks.com/contact',
          submittedAt: new Date().toISOString(),
          name,
          email,
          phone,
          locality,
          projectType,
          budget,
          message,
        }),
      });

      if (hookRes.ok) {
        return NextResponse.json({ ok: true, deliveredBy: 'webhook' });
      }
    }

    return NextResponse.json({ ok: true, deliveredBy: 'whatsapp_fallback' });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to submit form right now. Please message us directly on WhatsApp.' },
      { status: 400 }
    );
  }
}
