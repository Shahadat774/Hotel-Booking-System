import express from 'express';
import route from './route/hotel.route.js';
import { RoomCreatTask } from './job/room_creation_job.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

RoomCreatTask.start();

app.use('/hotel',route);
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
