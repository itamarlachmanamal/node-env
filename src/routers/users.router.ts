import morgan from 'morgan';
import fs from 'fs';
import path from 'path';import { Router, Request, Response } from 'express';
const logStream = fs.createWriteStream(path.join(__dirname, 'users-router.log'), { flags: 'a' });
import { logInfo, logError } from   '../middleware/logger';
import { IUser } from '../models/IUser';

const router = Router();
router.use(morgan('combined', { stream: logStream }));
const users: Array<{ id: number; name: string, email: string }> = [
    { id: 1, name: 'Alice', email: "alice@example.com" },
    { id: 2, name: 'Bob', email: "bob@example.com" }
];

// GET /users
router.get('/', (req: Request, res: Response) => {
  logInfo('users.router.ts', 'Fetching all users');
  res.json(users);
});

// GET /users
router.get('/error', (req: Request, res: Response) => {
  try {
    throw new Error('Simulated error');
  } catch (error) {
    logError('users.router.ts', `Error fetching users: ${error}`);
    res.status(500).json({ message: 'Internal Server Error' });
  } 
});

// POST /users
router.post('/', (req: Request, res: Response) => {
  logInfo('users.router.ts', 'Creating a new user');
  logInfo('users.router.ts', 'getting data from request body');
  const user: IUser = req.body;
  logInfo('users.router.ts', `got value ${user.name} ${user.email} from request body, creating user`);
  logInfo('users.router.ts', `user added successfully: ${user.name}`);
  users.push(user);
  res.status(201).json({
    message: 'User created',
    user: users[users.length - 1]
  });
});

export default router;
