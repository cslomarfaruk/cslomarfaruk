import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Simple per-instance rate limiting (IP -> { count, timestamp })
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();

const WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const MAX_REQUESTS = 3;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || '127.0.0.1';
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(req: Request) {
  const noStoreHeaders = { 'Cache-Control': 'no-store' };

  try {
    const ip = getClientIp(req);
    const now = Date.now();

    const userRateData = rateLimitMap.get(ip);
    if (userRateData && now - userRateData.timestamp < WINDOW_MS) {
      if (userRateData.count >= MAX_REQUESTS) {
        return NextResponse.json(
          { error: 'Too many requests. Please try again in a few minutes.' },
          { status: 429, headers: noStoreHeaders }
        );
      }
      userRateData.count += 1;
    } else {
      rateLimitMap.set(ip, { count: 1, timestamp: now });
    }

    if (rateLimitMap.size > 1000) {
      rateLimitMap.clear();
    }

    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const businessType = typeof body?.businessType === 'string' ? body.businessType.trim() : 'General';
    const budget = typeof body?.budget === 'string' ? body.budget.trim() : 'Not specified';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const turnstileToken = typeof body?.turnstileToken === 'string' ? body.turnstileToken.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please provide your name, email address, and project brief.' },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (name.length > 120 || email.length > 254 || message.length > 5000) {
      return NextResponse.json(
        { error: 'One or more fields exceed the allowed length.' },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400, headers: noStoreHeaders }
      );
    }

    // Cloudflare Turnstile verification (fail closed in production if key is missing)
    const turnstileSecret =
      process.env.TURNSTILE_SECRET_KEY ||
      (process.env.NODE_ENV !== 'production' ? '1x0000000000000000000000000000000AA' : '');

    if (!turnstileSecret) {
      console.error('TURNSTILE_SECRET_KEY is not configured in production.');
      return NextResponse.json(
        { error: 'Contact verification is temporarily unavailable. Please reach out via WhatsApp or email.' },
        { status: 503, headers: noStoreHeaders }
      );
    }

    if (!turnstileToken) {
      return NextResponse.json(
        { error: 'Security verification required. Please complete the check.' },
        { status: 400, headers: noStoreHeaders }
      );
    }

    try {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken,
          remoteip: ip,
        }),
      });

      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return NextResponse.json(
          { error: 'Security check failed. Please refresh and try again.' },
          { status: 403, headers: noStoreHeaders }
        );
      }
    } catch (turnstileErr) {
      console.error('Turnstile verification request failed:', turnstileErr);
      return NextResponse.json(
        { error: 'Security verification service temporarily unreachable. Please reach out via WhatsApp.' },
        { status: 503, headers: noStoreHeaders }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.error('SMTP credentials are not configured.');
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { error: 'Email service is temporarily unavailable. Please reach out directly via WhatsApp or cslomarfaruk@gmail.com.' },
          { status: 503, headers: noStoreHeaders }
        );
      }
      return NextResponse.json(
        { success: true, message: 'Inquiry logged in development mode.' },
        { headers: noStoreHeaders }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT) || 587,
      connectionTimeout: 7000,
      greetingTimeout: 7000,
      socketTimeout: 7000,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeType = escapeHtml(businessType);
    const safeBudget = escapeHtml(budget);
    const safeMessage = escapeHtml(message);

    await transporter.sendMail({
      from: `"DEV.CSL Portfolio" <${smtpUser}>`,
      to: process.env.CONTACT_EMAIL || smtpUser,
      replyTo: email,
      subject: `Portfolio Inquiry: ${name} (${businessType})`,
      text: `Name: ${name}\nEmail: ${email}\nCategory: ${businessType}\nBudget: ${budget}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding: 28px; border: 1px solid #0f766e; border-radius: 16px; background-color: #f8fafc; color: #0f172a;">
          <h2 style="color: #0f766e; margin-top: 0;">New Inquiry — DEV.CSL</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p><strong>Category:</strong> ${safeType}</p>
          <p><strong>Budget Range:</strong> ${safeBudget}</p>
          <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 18px 0;" />
          <p><strong>Project Brief:</strong></p>
          <p style="white-space: pre-wrap; background: #ffffff; padding: 14px; border-radius: 10px; border: 1px solid #e2e8f0;">${safeMessage}</p>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: 'Inquiry received' },
      { headers: noStoreHeaders }
    );
  } catch (error) {
    console.error('Failed to process contact form:', error);
    return NextResponse.json(
      { error: 'Unable to send message right now. Please try WhatsApp or cslomarfaruk@gmail.com.' },
      { status: 500, headers: noStoreHeaders }
    );
  }
}
