
import express from 'express';
import type { Request, Response } from 'express';
import { prisma } from './prisma/db.js'; // Note the .js extension required by NodeNext
import route from './route/review.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/review',route)
  

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});