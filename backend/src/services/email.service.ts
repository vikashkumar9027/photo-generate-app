import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'SendGrid',
  auth: {
    user: process.env.EMAIL_API_USER,
    pass: process.env.EMAIL_API_KEY,
  },
});

export const emailService = {
  async sendVerificationEmail(email: string, name: string) {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Verify your AI Studio Pro account',
      html: `<p>Hi ${name},</p><p>Thanks for signing up. Click here to verify your email.</p>`,
    });
  },
  async sendResetPasswordEmail(email: string, name: string) {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Reset your AI Studio Pro password',
      html: `<p>Hi ${name},</p><p>Use the password reset link to update your credentials.</p>`,
    });
  },
};
