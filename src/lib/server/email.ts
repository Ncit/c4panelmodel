/**
 * Email sending abstraction.
 *
 * Auth emails (verification, password reset) are now handled by Supabase Auth
 * and configured via Supabase Studio email templates.
 *
 * This module handles app-level emails only: welcome messages, notifications,
 * invitations, etc.
 *
 * When SMTP credentials are configured, emails are sent via a real SMTP connection.
 * Otherwise, emails are logged to the console (useful for development).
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

// --- App-level email templates ---
// (Auth emails like verification and password reset are handled by Supabase Auth)

export function sendWelcomeEmail(to: string, name: string): Promise<void> {
	return sendEmail({
		to,
		subject: 'Welcome to C4Panel',
		html: `
			<h2>Welcome, ${name}!</h2>
			<p>Your C4Panel account is ready. Start modeling your software architecture today.</p>
			<p><a href="http://localhost:5173/dashboard">Go to dashboard</a></p>
		`,
		text: `Welcome, ${name}! Visit http://localhost:5173/dashboard to get started.`
	});
}
