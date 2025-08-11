import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: 'user@example.com',
    pass: 'your_password'
  }
});

export const sendEmail = async (to: string, subject: string, text: string) => {
  try {
    await transporter.sendMail({ from: 'no-reply@example.com', to, subject, text });
    logger.info('Email sent successfully');
  } catch (error) {
    logger.error('Error sending email:', error);
  }
};
