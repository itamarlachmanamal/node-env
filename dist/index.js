"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const logger_1 = require("./middleware/logger");
const users_router_1 = __importDefault(require("./routers/users.router"));
// טען את קובץ .env
dotenv_1.default.config();
// השתמש במשתנים
const port = process.env.PORT || 5000;
const appName = process.env.APP_NAME || 'Default App';
const debug = process.env.DEBUG === 'true';
// יצירת זרם כתיבה לקובץ לוג
const logStream = fs_1.default.createWriteStream(path_1.default.join(__dirname, 'server.log'), { flags: 'a' });
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use('/users', users_router_1.default);
app.use((0, morgan_1.default)('combined', { stream: logStream }));
app.get('/', (req, res) => {
    res.send('Hello from Express + TypeScript!');
});
app.listen(port, () => {
    const str = `🚀 ${appName} is running on port ${port}`;
    console.log(str);
    (0, logger_1.logInfo)('index.ts', str);
});
console.log(`🚀 Starting ${appName} on port ${port}`);
if (debug) {
    const str = "🛠 Debug mode is ON";
    console.log((str));
    (0, logger_1.logInfo)('index.ts', str);
}
//# sourceMappingURL=index.js.map