import { Worker } from 'bullmq';
import { connection } from '../config/redis.queue.js';
import path from 'path';
import Handlebars from 'handlebars';
import fs from 'fs/promises'
import { transporter } from '../config/email.config.js';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

export const emailWorker = new Worker(
  'email',
  async (job) => {
    const { to, subject, body } = job.data;
    // Simulate sending email
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const templatePath = path.join(__dirname, '../templates/welcome.hbs');
    const templateSource = await fs.readFile(templatePath, 'utf-8');
    const template = Handlebars.compile(templateSource);

    const html = template({
      name: to,
      body,
      sentAt: new Date().toISOString(),
    });

    // Send
    const info = await transporter.sendMail({
      from: `"My App" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    return { messageId: info.messageId, sent: true };
  },
  { connection }
);

emailWorker.on('ready', () => {
  console.log('✅ Worker is ready and listening');
});
emailWorker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

emailWorker.on('failed', (job, err) => {
  console.error(`Job ${job?.id} failed:`, err.message);
});