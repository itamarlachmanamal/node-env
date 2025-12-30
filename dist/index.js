"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
// טען את קובץ .env
dotenv_1.default.config();
// השתמש במשתנים
const port = process.env.PORT || 5000;
const appName = process.env.APP_NAME || 'Default App';
const debug = process.env.DEBUG === 'true';
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get('/', (req, res) => {
    res.send('Hello from Express + TypeScript!');
});
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
console.log(`🚀 Starting ${appName} on port ${port}`);
if (debug) {
    console.log("🛠 Debug mode is ON");
}
//# sourceMappingURL=index.js.map