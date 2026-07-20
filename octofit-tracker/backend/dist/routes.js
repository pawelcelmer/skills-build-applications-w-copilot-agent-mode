"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const models_1 = require("./models");
const router = (0, express_1.Router)();
const createBaseUrl = () => {
    const codespaceName = process.env.CODESPACE_NAME;
    return codespaceName
        ? `https://${codespaceName}-8000.app.github.dev`
        : 'http://localhost:8000';
};
router.get('/api/users', async (_req, res) => {
    const users = await models_1.User.find({}).lean();
    res.json({
        message: 'Users endpoint',
        baseUrl: createBaseUrl(),
        users,
    });
});
router.get('/api/teams', async (_req, res) => {
    const teams = await models_1.Team.find({}).lean();
    res.json({
        message: 'Teams endpoint',
        baseUrl: createBaseUrl(),
        teams,
    });
});
router.get('/api/activities', async (_req, res) => {
    const activities = await models_1.Activity.find({}).lean();
    res.json({
        message: 'Activities endpoint',
        baseUrl: createBaseUrl(),
        activities,
    });
});
router.get('/api/leaderboard', async (_req, res) => {
    const leaderboard = await models_1.LeaderboardEntry.find({}).sort({ rank: 1 }).lean();
    res.json({
        message: 'Leaderboard endpoint',
        baseUrl: createBaseUrl(),
        leaderboard,
    });
});
router.get('/api/workouts', async (_req, res) => {
    const workouts = await models_1.Workout.find({}).lean();
    res.json({
        message: 'Workouts endpoint',
        baseUrl: createBaseUrl(),
        workouts,
    });
});
exports.default = router;
