
import express from 'express';
import type { Request, Response } from 'express';
import { prisma } from './prisma/db.js'; // Note the .js extension required by NodeNext

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET /review - Fetch all review

    const users = await prisma.review.findMany();
    console.log(users);
  

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});