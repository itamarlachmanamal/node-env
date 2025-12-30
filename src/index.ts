import dotenv from 'dotenv';
import express, { Request, Response, Router } from 'express';
import morgan from 'morgan';
import fs from 'fs';
import path from 'path';
import { logInfo, logError } from   './middleware/logger';

import usersRouter from  './routers/users.router';  
// טען את קובץ .env
dotenv.config();

// השתמש במשתנים
const port = process.env.PORT || 5000;
const appName = process.env.APP_NAME || 'Default App';
const debug = process.env.DEBUG === 'true';


// יצירת זרם כתיבה לקובץ לוג
const logStream = fs.createWriteStream(path.join(__dirname, 'server.log'), { flags: 'a' });

const app  = express();
app.use(express.json());
app.use('/users', usersRouter);
app.use(morgan('combined', { stream: logStream }))
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Express + TypeScript!');
});

app.listen(port , () => {
  const str = `🚀 ${appName} is running on port ${port}`;
  console.log(str);
  logInfo('index.ts', str);
});


console.log(`🚀 Starting ${appName} on port ${port}`);
if (debug) {
  const str: string = "🛠 Debug mode is ON";
  console.log((str));
    logInfo('index.ts', str);
}
