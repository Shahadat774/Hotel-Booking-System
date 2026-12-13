import express from 'express';
import { Configserver } from './config/maincon.js';
import route from './route/Booking.js';
import { emailQueue } from './config/redis.config.js';
const app = express();
const port: number = Configserver.PORT;
app.use(express.json());
app.use('/book',route)

  const  to= "HR_from booking"
  const subject="apply for job"
  const body="please"
for(let i=0;i<1;i++){
  const job = await emailQueue.add('send', { to, subject, body });
  //console.log(i);
  //console.log(await emailQueue.getJobCounts());
  console.log(await emailQueue.getWorkersCount());
}
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});