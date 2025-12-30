"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const morgan_1 = __importDefault(require("morgan"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const express_1 = require("express");
const logStream = fs_1.default.createWriteStream(path_1.default.join(__dirname, 'users-router.log'), { flags: 'a' });
const logger_1 = require("../middleware/logger");
const router = (0, express_1.Router)();
router.use((0, morgan_1.default)('combined', { stream: logStream }));
const users = [
    { id: 1, name: 'Alice', email: "alice@example.com" },
    { id: 2, name: 'Bob', email: "bob@example.com" }
];
// GET /users
router.get('/', (req, res) => {
    (0, logger_1.logInfo)('users.router.ts', 'Fetching all users');
    res.json(users);
});
// GET /users
router.get('/error', (req, res) => {
    try {
        throw new Error('Simulated error');
    }
    catch (error) {
        (0, logger_1.logError)('users.router.ts', `Error fetching users: ${error}`);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});
// POST /users
router.post('/', (req, res) => {
    (0, logger_1.logInfo)('users.router.ts', 'Creating a new user');
    (0, logger_1.logInfo)('users.router.ts', 'getting data from request body');
    const user = req.body;
    (0, logger_1.logInfo)('users.router.ts', `got value ${user.name} ${user.email} from request body, creating user`);
    (0, logger_1.logInfo)('users.router.ts', `user added successfully: ${user.name}`);
    users.push(user);
    res.status(201).json({
        message: 'User created',
        user: users[users.length - 1]
    });
});
exports.default = router;
//# sourceMappingURL=users.router.js.map