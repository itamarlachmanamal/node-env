import morgan from 'morgan';
import fs from 'fs';
import path from 'path';import { Router, Request, Response } from 'express';
const logStream = fs.createWriteStream(path.join(__dirname, 'users-router.log'), { flags: 'a' });
import { logInfo, logError } from   '../middleware/logger';

const router = Router();
router.use(morgan('combined', { stream: logStream }));

// GET /users
router.get('/', (req: Request, res: Response) => {
  logInfo('users.router.ts', 'Fetching all users');
  res.json([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
  ]);
});

// POST /users
router.post('/', (req: Request, res: Response) => {
 
  logInfo('users.router.ts', 'Creating a new user');
  const { name, email } = req.body;
  res.status(201).json({
    message: 'User created',
    user: { name, email }
  });
});

export default router;
