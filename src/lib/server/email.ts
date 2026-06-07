/**
 * Email sending abstraction.
 *
 * When SMTP credentials are configured in the environment, emails are sent
 * via a real SMTP connection. Otherwise, emails are logged to the console
 * (useful for development and testing).
 *
 * To integrate a production provider (Resend, SendGrid, SES, etc.),
 * replace the `send` function body.
 */

import { env } from './env';
import { logger } from './logger';

export interface EmailOptions {
	to: string;
	subject: string;
	html: string;
	text?: string;
}

async function sendSmtp(opts: EmailOptions): Promise<void> {
	// Lazy-import nodemailer so it's only required when SMTP is configured.
	// In production, install `nodemailer` and `@types/nodemailer`.
	try {
		// @ts-expect-error — nodemailer is a lazy optional dep; install it for SMTP support.
		const nodemailer = await import('nodemailer');
		const transport = nodemailer.createTransport({
			host: env.SMTP_HOST!,
			port: env.SMTP_PORT!,
			secure: env.SMTP_PORT === 465,
			auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined
		});
		await transport.sendMail({
			from: env.EMAIL_FROM ?? 'noreply@c4panel.dev',
			to: opts.to,
			subject: opts.subject,
			html: opts.html,
			text: opts.text
		});
	} catch (err) {
		logger.error('Failed to send email via SMTP', { to: opts.to, error: String(err) });
		throw err;
	}
}

function sendStub(opts: EmailOptions): void {
	logger.info('📧 Email (stub — not sent)', {
		to: opts.to,
		subject: opts.subject,
		preview: opts.html.slice(0, 200)
	});
}

/**
 * Send an email. Uses SMTP when configured, otherwise logs the email.
 */
export async function sendEmail(opts: EmailOptions): Promise<void> {
	if (env.SMTP_HOST) {
		await sendSmtp(opts);
	} else {
		sendStub(opts);
	}
}

// --- Email templates ---

export function sendPasswordResetEmail(to: string, token: string, origin: string): Promise<void> {
	const url = `${origin}/reset-password/${token}`;
	return sendEmail({
		to,
		subject: 'Reset your C4Panel password',
		html: `
			<h2>Password Reset</h2>
			<p>You requested a password reset. Click the link below to set a new password:</p>
			<p><a href="${url}">${url}</a></p>
			<p>This link expires in 1 hour. If you didn't request this, you can safely ignore this email.</p>
		`,
		text: `Reset your password: ${url}\n\nThis link expires in 1 hour.`
	});
}

export function sendVerificationEmail(to: string, token: string, origin: string): Promise<void> {
	const url = `${origin}/verify-email/${token}`;
	return sendEmail({
		to,
		subject: 'Verify your C4Panel email',
		html: `
			<h2>Welcome to C4Panel</h2>
			<p>Please verify your email address by clicking the link below:</p>
			<p><a href="${url}">${url}</a></p>
			<p>If you didn't create an account, you can safely ignore this email.</p>
		`,
		text: `Verify your email: ${url}`
	});
}
