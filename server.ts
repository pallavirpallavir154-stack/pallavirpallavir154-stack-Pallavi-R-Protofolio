import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

app.use(express.json());

// Helper to sanitize HTML for email bodies
function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Email Transporter Factory
function createTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: {
      rejectUnauthorized: false // Helps avoid SSL handshake issues on Cloud Run containers
    }
  });
}

const ADMIN_PRIMARY_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || 'pallavirpallavir154@gmail.com';
const SENDER_ADDRESS = process.env.EMAIL_FROM_ADDRESS || process.env.SMTP_USER || 'pallavirpallavir154@gmail.com';
const SENDER_NAME = process.env.EMAIL_FROM_NAME || 'Pallavi R (Portfolio)';

// ============================================================================
// API ENDPOINTS
// ============================================================================

// 1. Email Service Health & Configuration Check Endpoint
app.get('/api/email/status', async (_req: Request, res: Response) => {
  const transporter = createTransporter();
  const configured = Boolean(transporter);

  if (!configured) {
    return res.json({
      configured: false,
      adminEmail: ADMIN_PRIMARY_EMAIL,
      service: 'SMTP (Pending Credentials in .env)',
      message: 'SMTP credentials (SMTP_USER & SMTP_PASS) not set in .env. Please configure SMTP to activate live outbound emails.'
    });
  }

  try {
    await transporter!.verify();
    return res.json({
      configured: true,
      adminEmail: ADMIN_PRIMARY_EMAIL,
      service: process.env.SMTP_HOST || 'smtp.gmail.com',
      message: 'SMTP Transporter verified successfully and ready for live email delivery.'
    });
  } catch (err: any) {
    return res.json({
      configured: false,
      adminEmail: ADMIN_PRIMARY_EMAIL,
      service: process.env.SMTP_HOST || 'smtp.gmail.com',
      message: `SMTP Connection test failed: ${err.message}`
    });
  }
});

// 2. Contact Form Submission -> Admin Email Notification
app.post('/api/messages/notify-admin', async (req: Request, res: Response) => {
  try {
    const { messageId, senderName, senderEmail, subject, message } = req.body;

    if (!senderName || !senderEmail || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters: senderName, senderEmail, message.'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(senderEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid sender email address.'
      });
    }

    const transporter = createTransporter();
    if (!transporter) {
      console.warn('[EMAIL SERVICE WARNING] SMTP_USER or SMTP_PASS missing in .env. Live email skipped.');
      return res.status(400).json({
        success: false,
        error: 'SMTP email credentials (SMTP_USER and SMTP_PASS) are not configured in environment variables. Please configure SMTP credentials in .env.'
      });
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const adminWorkspaceUrl = `${appUrl.replace(/\/$/, '')}/#admin`;
    const cleanSubject = subject || 'Direct Contact Form Inquiry';

    const mailOptions = {
      from: `"${SENDER_NAME}" <${SENDER_ADDRESS}>`,
      to: ADMIN_PRIMARY_EMAIL,
      replyTo: `"${senderName}" <${senderEmail}>`,
      subject: `New Portfolio Message — [${cleanSubject}]`,
      text: `You received a new message from your portfolio.\n\nName: ${senderName}\nEmail: ${senderEmail}\nSubject: ${cleanSubject}\n\nMessage:\n${message}\n\nOpen Admin Workspace: ${adminWorkspaceUrl}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #0f172a; color: #f8fafc; border-radius: 20px; border: 1px solid #1e293b;">
          <div style="border-bottom: 2px solid #1e293b; padding-bottom: 16px; margin-bottom: 20px;">
            <span style="background-color: #065f46; color: #34d399; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px;">New Portfolio Inquiry</span>
            <h2 style="color: #ffffff; margin: 12px 0 0 0; font-size: 22px; font-weight: 800;">${escapeHtml(cleanSubject)}</h2>
          </div>
          
          <div style="background-color: #1e293b; padding: 18px; border-radius: 14px; margin-bottom: 20px; border: 1px solid #334155;">
            <p style="margin: 6px 0; font-size: 14px; color: #cbd5e1;"><strong style="color: #94a3b8;">Visitor Name:</strong> <span style="color: #ffffff; font-weight: 600;">${escapeHtml(senderName)}</span></p>
            <p style="margin: 6px 0; font-size: 14px; color: #cbd5e1;"><strong style="color: #94a3b8;">Visitor Email:</strong> <a href="mailto:${escapeHtml(senderEmail)}" style="color: #34d399; text-decoration: none; font-weight: 600;">${escapeHtml(senderEmail)}</a></p>
            <p style="margin: 6px 0; font-size: 14px; color: #cbd5e1;"><strong style="color: #94a3b8;">Subject:</strong> <span style="color: #ffffff;">${escapeHtml(cleanSubject)}</span></p>
          </div>

          <div style="background-color: #020617; padding: 20px; border-radius: 14px; border: 1px solid #334155; margin-bottom: 24px;">
            <h4 style="color: #64748b; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin-top: 0; margin-bottom: 12px;">Visitor Message Body</h4>
            <div style="color: #f1f5f9; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</div>
          </div>

          <div style="text-align: center; margin-top: 24px; padding-top: 16px; border-top: 1px solid #1e293b;">
            <a href="${adminWorkspaceUrl}" style="background-color: #10b981; color: #020617; font-weight: 800; padding: 14px 28px; border-radius: 12px; text-decoration: none; display: inline-block; font-size: 14px; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">Open Admin Messages Workspace &rarr;</a>
          </div>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('[EMAIL SERVICE] Admin notification sent successfully:', info.messageId);

    return res.json({
      success: true,
      messageId: info.messageId,
      recipient: ADMIN_PRIMARY_EMAIL
    });
  } catch (err: any) {
    console.error('[EMAIL SERVICE ERROR] Failed to send admin notification:', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to dispatch admin notification email.'
    });
  }
});

// 3. Admin Reply -> Visitor Email Delivery
app.post('/api/messages/reply', async (req: Request, res: Response) => {
  try {
    const { messageId, visitorName, visitorEmail, originalSubject, replyText } = req.body;

    if (!visitorEmail || !replyText) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters: visitorEmail and replyText.'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(visitorEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid recipient visitor email address.'
      });
    }

    const transporter = createTransporter();
    if (!transporter) {
      console.warn('[EMAIL SERVICE WARNING] SMTP_USER or SMTP_PASS missing in .env. Live reply email skipped.');
      return res.status(400).json({
        success: false,
        error: 'SMTP credentials (SMTP_USER and SMTP_PASS) are not configured in environment variables. Please add SMTP credentials to .env to deliver live emails.'
      });
    }

    const cleanVisitorName = visitorName || 'Valued Contact';
    const cleanSubject = originalSubject || 'Portfolio Inquiry';
    const replySubject = cleanSubject.startsWith('Re:') ? cleanSubject : `Re: ${cleanSubject}`;

    const mailOptions = {
      from: `"${SENDER_NAME}" <${SENDER_ADDRESS}>`,
      to: `"${cleanVisitorName}" <${visitorEmail}>`,
      replyTo: `"${SENDER_NAME}" <${ADMIN_PRIMARY_EMAIL}>`,
      subject: replySubject,
      text: `Hi ${cleanVisitorName},\n\n${replyText}\n\nBest regards,\nPallavi R`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #ffffff; color: #0f172a; border: 1px solid #e2e8f0; border-radius: 20px;">
          <div style="margin-bottom: 24px;">
            <p style="font-size: 15px; color: #0f172a; margin-bottom: 16px;">Hi <strong>${escapeHtml(cleanVisitorName)}</strong>,</p>
            <div style="font-size: 15px; line-height: 1.7; color: #334155; white-space: pre-wrap; margin-bottom: 28px; background-color: #f8fafc; padding: 20px; border-radius: 12px; border-left: 4px solid #10b981;">${escapeHtml(replyText)}</div>
            <p style="font-size: 14px; color: #475569; margin: 0; line-height: 1.5;">Best regards,<br/><strong style="color: #0f172a; font-size: 16px;">Pallavi R</strong></p>
          </div>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;"/>
          <p style="font-size: 11px; color: #94a3b8; font-family: monospace; text-align: center;">This email is sent in response to your inquiry on Pallavi R's Portfolio.</p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('[EMAIL SERVICE] Visitor reply email delivered successfully:', info.messageId);

    return res.json({
      success: true,
      messageId: info.messageId,
      recipient: visitorEmail
    });
  } catch (err: any) {
    console.error('[EMAIL SERVICE ERROR] Failed to send visitor reply:', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to send reply email to visitor.'
    });
  }
});

// ============================================================================
// VITE / STATIC FILE MIDDLEWARE
// ============================================================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`[SERVER] Express Server running on http://${HOST}:${PORT}`);
  });
}

startServer();
