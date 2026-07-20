import { Router } from 'express';
import { Activity, LeaderboardEntry, Team, User, Workout } from './models';

const router = Router();

const createBaseUrl = () => {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
};

router.get('/api/users', async (_req, res) => {
  const users = await User.find({}).lean();
  res.json({
    message: 'Users endpoint',
    baseUrl: createBaseUrl(),
    users,
  });
});

router.get('/api/teams', async (_req, res) => {
  const teams = await Team.find({}).lean();
  res.json({
    message: 'Teams endpoint',
    baseUrl: createBaseUrl(),
    teams,
  });
});

router.get('/api/activities', async (_req, res) => {
  const activities = await Activity.find({}).lean();
  res.json({
    message: 'Activities endpoint',
    baseUrl: createBaseUrl(),
    activities,
  });
});

router.get('/api/leaderboard', async (_req, res) => {
  const leaderboard = await LeaderboardEntry.find({}).sort({ rank: 1 }).lean();
  res.json({
    message: 'Leaderboard endpoint',
    baseUrl: createBaseUrl(),
    leaderboard,
  });
});

router.get('/api/workouts', async (_req, res) => {
  const workouts = await Workout.find({}).lean();
  res.json({
    message: 'Workouts endpoint',
    baseUrl: createBaseUrl(),
    workouts,
  });
});

export default router;
