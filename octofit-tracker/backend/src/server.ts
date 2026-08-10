import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import routes from './routes';
import { seedDatabase } from './scripts/seed';

const app = express();
const PORT = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.locals.apiBaseUrl = apiBaseUrl;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', apiBaseUrl });
});

app.use(routes);

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db')
  .then(async () => {
    console.log('MongoDB connected');

    try {
      const collections = [
        'users',
        'teams',
        'activities',
        'leaderboardentries',
        'workouts',
      ] as const;

      const db = mongoose.connection.db;
      if (!db) {
        throw new Error('MongoDB database handle is not available');
      }

      const collectionStatuses = await Promise.all(
        collections.map(async (collectionName) => {
          const collection = db.collection(collectionName);
          const count = await collection.countDocuments();
          return count > 0;
        }),
      );

      const hasSeedData = collectionStatuses.some(Boolean);
      if (!hasSeedData) {
        await seedDatabase();
      }
    } catch (err) {
      console.error('Seeding error:', err);
    }
  })
  .catch((err) => console.error('MongoDB connection error:', err));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend listening on port ${PORT} on 0.0.0.0`);
});
