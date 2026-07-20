import mongoose, { Schema, model } from 'mongoose';

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: Number,
  fitnessLevel: String,
  city: String,
}, { timestamps: true });

const teamSchema = new Schema({
  name: { type: String, required: true },
  sport: String,
  members: [{ type: String }],
  goal: String,
}, { timestamps: true });

const activitySchema = new Schema({
  userName: { type: String, required: true },
  type: { type: String, required: true },
  durationMinutes: Number,
  distanceKm: Number,
  date: { type: Date, default: Date.now },
}, { timestamps: true });

const leaderboardSchema = new Schema({
  name: { type: String, required: true },
  points: { type: Number, required: true },
  streak: Number,
  rank: Number,
}, { timestamps: true });

const workoutSchema = new Schema({
  name: { type: String, required: true },
  difficulty: String,
  durationMinutes: Number,
  focus: String,
  equipment: [{ type: String }],
}, { timestamps: true });

export const User = mongoose.models.User || model('User', userSchema);
export const Team = mongoose.models.Team || model('Team', teamSchema);
export const Activity = mongoose.models.Activity || model('Activity', activitySchema);
export const LeaderboardEntry = mongoose.models.LeaderboardEntry || model('LeaderboardEntry', leaderboardSchema);
export const Workout = mongoose.models.Workout || model('Workout', workoutSchema);
