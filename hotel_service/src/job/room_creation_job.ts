
import cron from 'node-cron';
import { createRoomsForNextDays } from '../service/room.service.js';

export const RoomCreatTask = cron.schedule('0 0 * * *', async() => {
  const r=await createRoomsForNextDays()
  console.log('Running job  Every day at midnight:',r);
}, {
  timezone: 'Asia/Dhaka',
  noOverlap: true 
});


