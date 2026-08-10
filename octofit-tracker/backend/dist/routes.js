"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const models_1 = require("./models");
const router = (0, express_1.Router)();
const createBaseUrl = (req) => {
    const configuredBaseUrl = req.app.locals.apiBaseUrl;
    return configuredBaseUrl || (process.env.CODESPACE_NAME
        ? `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`
        : 'http://localhost:8000');
};
router.get('/api/users', async (req, res) => {
    const users = await models_1.User.find({}).lean();
    res.json({
        message: 'Users endpoint',
        baseUrl: createBaseUrl(req),
        users,
    });
});
router.get('/api/teams', async (req, res) => {
    const teams = await models_1.Team.find({}).lean();
    res.json({
        message: 'Teams endpoint',
        baseUrl: createBaseUrl(req),
        teams,
    });
});
router.get('/api/activities', async (req, res) => {
    const activities = await models_1.Activity.find({}).lean();
    res.json({
        message: 'Activities endpoint',
        baseUrl: createBaseUrl(req),
        activities,
    });
});
router.get('/api/leaderboard', async (req, res) => {
    const leaderboard = await models_1.LeaderboardEntry.find({}).sort({ rank: 1 }).lean();
    res.json({
        message: 'Leaderboard endpoint',
        baseUrl: createBaseUrl(req),
        leaderboard,
    });
});
router.get('/api/workouts', async (req, res) => {
    const workouts = await models_1.Workout.find({}).lean();
    res.json({
        message: 'Workouts endpoint',
        baseUrl: createBaseUrl(req),
        workouts,
    });
});
exports.default = router;
