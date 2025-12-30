import dotenv from 'dotenv';
import express, { Request, Response, Router } from 'express';


// טען את קובץ .env
dotenv.config();

// השתמש במשתנים
const port = process.env.PORT || 5000;
const appName = process.env.APP_NAME || 'Default App';
const debug = process.env.DEBUG === 'true';


const app  = express();
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Express + TypeScript!');
});

app.listen(port , () => {
  console.log(`Server running on http://localhost:${port}`);
});


console.log(`🚀 Starting ${appName} on port ${port}`);
if (debug) {
  console.log("🛠 Debug mode is ON");
}
