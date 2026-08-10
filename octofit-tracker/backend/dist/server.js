"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const routes_1 = __importDefault(require("./routes"));
const seed_1 = require("./scripts/seed");
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
app.locals.apiBaseUrl = apiBaseUrl;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', apiBaseUrl });
});
app.use(routes_1.default);
mongoose_1.default.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db')
    .then(async () => {
    console.log('MongoDB connected');
    try {
        const collections = [
            'users',
            'teams',
            'activities',
            'leaderboardentries',
            'workouts',
        ];
        const db = mongoose_1.default.connection.db;
        if (!db) {
            throw new Error('MongoDB database handle is not available');
        }
        const collectionStatuses = await Promise.all(collections.map(async (collectionName) => {
            const collection = db.collection(collectionName);
            const count = await collection.countDocuments();
            return count > 0;
        }));
        const hasSeedData = collectionStatuses.some(Boolean);
        if (!hasSeedData) {
            await (0, seed_1.seedDatabase)();
        }
    }
    catch (err) {
        console.error('Seeding error:', err);
    }
})
    .catch((err) => console.error('MongoDB connection error:', err));
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend listening on port ${PORT} on 0.0.0.0`);
});
