import express from 'express';
import type { Request, Response } from 'express';
import { prisma } from './prisma/Client.js'; // Note the .js extension required by NodeNext

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET /users - Fetch all users

    const users = await prisma.hotel.findMany();
    console.log(users);
  
/*
// POST /users - Create a new user
app.post('/users', async (req: Request, res: Response) => {
  const {  name } = req.body;
  try {
    const newUser = await prisma.hotel.create({
      data: {  name },
    });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ error: 'Email already exists or invalid data' });
  }
});
*/
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
