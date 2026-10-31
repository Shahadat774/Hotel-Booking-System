import express from 'express';
import  type { Request,Response } from 'express';
import { emailQueue } from './config/redis.queue.js';
import './queue_worker/jobs.worker.js';
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Strongly typed route handler
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Express + TypeScript server is running successfully!' });
});
  const  to= "hbsetu4@gmail.com"
  const subject="apply for job"
  const body="please"
for(let i=0;i<1;i++){
  const job = await emailQueue.add('send', { to, subject, body });
  //console.log(i);
  //console.log(await emailQueue.getJobCounts());
  console.log(await emailQueue.getWorkersCount());
}
console.log(process.env.SMTP_FROM);
app.listen(PORT, () => {
  console.log(`[server]: Server is running at http://localhost:${PORT}`);
});
//Hotel Booking
//xrns vcsa gmuq yzhm