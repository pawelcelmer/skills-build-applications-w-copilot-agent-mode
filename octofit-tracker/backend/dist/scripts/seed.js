"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDatabase = seedDatabase;
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../models");
const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            models_1.User.deleteMany({}),
            models_1.Team.deleteMany({}),
            models_1.Activity.deleteMany({}),
            models_1.LeaderboardEntry.deleteMany({}),
            models_1.Workout.deleteMany({}),
        ]);
        const users = await models_1.User.insertMany([
            { name: 'Ada Lovelace', email: 'ada@example.com', age: 36, fitnessLevel: 'Intermediate', city: 'London' },
            { name: 'Linus Torvalds', email: 'linus@example.com', age: 54, fitnessLevel: 'Advanced', city: 'Helsinki' },
            { name: 'Maya Chen', email: 'maya@example.com', age: 29, fitnessLevel: 'Beginner', city: 'Seattle' },
        ]);
        await models_1.Team.insertMany([
            { name: 'Alpha Squad', sport: 'Running', members: users.slice(0, 2).map((user) => user.name), goal: 'Complete 10K each week' },
            { name: 'Delta Force', sport: 'Cycling', members: [users[2].name], goal: 'Build endurance for a charity ride' },
        ]);
        await models_1.Activity.insertMany([
            { userName: users[0].name, type: 'Run', durationMinutes: 35, distanceKm: 5.2, date: new Date('2026-07-10') },
            { userName: users[1].name, type: 'Strength', durationMinutes: 50, distanceKm: 0, date: new Date('2026-07-12') },
            { userName: users[2].name, type: 'Cycling', durationMinutes: 40, distanceKm: 12.8, date: new Date('2026-07-14') },
        ]);
        await models_1.LeaderboardEntry.insertMany([
            { name: users[0].name, points: 1320, streak: 6, rank: 1 },
            { name: users[1].name, points: 1280, streak: 4, rank: 2 },
            { name: users[2].name, points: 940, streak: 2, rank: 3 },
        ]);
        await models_1.Workout.insertMany([
            { name: 'HIIT Circuit', difficulty: 'Intermediate', durationMinutes: 25, focus: 'Cardio', equipment: ['Jump rope', 'Mat'] },
            { name: 'Mobility Flow', difficulty: 'Beginner', durationMinutes: 15, focus: 'Recovery', equipment: ['Yoga mat'] },
            { name: 'Power Strength', difficulty: 'Advanced', durationMinutes: 45, focus: 'Strength', equipment: ['Dumbbells', 'Bench'] },
        ]);
        console.log('Seed the octofit_db database with test data');
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
if (require.main === module) {
    seedDatabase();
}
