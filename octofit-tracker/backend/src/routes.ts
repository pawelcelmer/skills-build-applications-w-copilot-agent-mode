import { Request, Router } from 'express';
import { Activity, LeaderboardEntry, Team, User, Workout } from './models';

const router = Router();

const createBaseUrl = (req: Request) => {
  const configuredBaseUrl = req.app.locals.apiBaseUrl as string | undefined;
  return configuredBaseUrl || (process.env.CODESPACE_NAME
    ? `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`
    : 'http://localhost:8000');
};

router.get('/api/users', async (req, res) => {
  const users = await User.find({}).lean();
  res.json({
    message: 'Users endpoint',
    baseUrl: createBaseUrl(req),
    users,
  });
});

router.get('/api/teams', async (req, res) => {
  const teams = await Team.find({}).lean();
  res.json({
    message: 'Teams endpoint',
    baseUrl: createBaseUrl(req),
    teams,
  });
});

router.get('/api/activities', async (req, res) => {
  const activities = await Activity.find({}).lean();
  res.json({
    message: 'Activities endpoint',
    baseUrl: createBaseUrl(req),
    activities,
  });
});

router.get('/api/leaderboard', async (req, res) => {
  const leaderboard = await LeaderboardEntry.find({}).sort({ rank: 1 }).lean();
  res.json({
    message: 'Leaderboard endpoint',
    baseUrl: createBaseUrl(req),
    leaderboard,
  });
});

router.get('/api/workouts', async (req, res) => {
  const workouts = await Workout.find({}).lean();
  res.json({
    message: 'Workouts endpoint',
    baseUrl: createBaseUrl(req),
    workouts,
  });
});

export default router;
