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
// GET /users
router.get('/', (req, res) => {
    (0, logger_1.logInfo)('users.router.ts', 'Fetching all users');
    res.json([
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
    ]);
});
// POST /users
router.post('/', (req, res) => {
    (0, logger_1.logInfo)('users.router.ts', 'Creating a new user');
    const { name, email } = req.body;
    res.status(201).json({
        message: 'User created',
        user: { name, email }
    });
});
exports.default = router;
//# sourceMappingURL=users.router.js.map