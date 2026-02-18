import nodemailer from 'nodemailer';

export async function notifyLead(message: string) {
  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChat = process.env.TELEGRAM_CHAT_ID;

  if (tgToken && tgChat) {
    await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: tgChat, text: message })
    }).catch(() => undefined);
  }

  if (process.env.SMTP_HOST && process.env.LEAD_NOTIFY_EMAIL) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: false,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.LEAD_NOTIFY_EMAIL,
      subject: 'Новая заявка с сайта',
      text: message
    }).catch(() => undefined);
  }
}
