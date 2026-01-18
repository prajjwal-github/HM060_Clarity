import { Mood, Transaction, Habit, Decision } from './types';

export const initialMoods: Mood[] = [
  { id: '1', date: new Date(new Date().setDate(new Date().getDate() - 4)), mood: 'happy', note: 'Productive day at work, shipped a new feature.' },
  { id: '2', date: new Date(new Date().setDate(new Date().getDate() - 3)), mood: 'neutral', note: 'Just a regular day, meetings and coding.' },
  { id: '3', date: new Date(new Date().setDate(new Date().getDate() - 2)), mood: 'sad', note: 'Feeling a bit down after a difficult bug.' },
  { id: '4', date: new Date(new Date().setDate(new Date().getDate() - 1)), mood: 'calm', note: 'Relaxing evening, watched a movie.' },
];

export const initialTransactions: Transaction[] = [
  { id: '1', date: new Date(new Date().setDate(new Date().getDate() - 15)), type: 'income', category: 'Salary', amount: 3000, description: 'Monthly salary' },
  { id: '2', date: new Date(new Date().setDate(new Date().getDate() - 5)), type: 'expense', category: 'Food', amount: 75, description: 'Groceries' },
  { id: '3', date: new Date(new Date().setDate(new Date().getDate() - 4)), type: 'expense', category: 'Transport', amount: 50, description: 'Gas' },
  { id: '4', date: new Date(new Date().setDate(new Date().getDate() - 3)), type: 'expense', category: 'Fun', amount: 30, description: 'Cinema tickets' },
  { id: '5', date: new Date(new Date().setDate(new Date().getDate() - 2)), type: 'expense', category: 'Cafe', amount: 12, description: 'Coffee with a friend' },
  { id: '6', date: new Date(new Date().setDate(new Date().getDate() - 1)), type: 'expense', category: 'Shopping', amount: 120, description: 'New shoes' },
  { id: '7', date: new Date(), type: 'expense', category: 'Bills', amount: 85, description: 'Internet Bill' },
];

export const initialHabits: Habit[] = [
  { id: '1', name: 'Read 10 pages', icon: 'BookOpen', goal: 7, progress: 4, streak: 12, completedToday: false },
  { id: '2', name: 'Meditate 15 mins', icon: 'BrainCircuit', goal: 7, progress: 5, streak: 5, completedToday: true },
  { id: '3', name: 'Exercise', icon: 'Dumbbell', goal: 4, progress: 2, streak: 3, completedToday: false },
  { id: '4', name: 'Drink 8 glasses of water', icon: 'GlassWater', goal: 7, progress: 6, streak: 20, completedToday: true },
];

export const initialDecisions: Decision[] = [
  { id: '1', date: new Date(), decision: 'Start a new side project with Next.js and Vercel', reason: 'To learn a new skill and potentially earn extra income. It also seems like a fun challenge.', feeling: 'Excited and a bit nervous' },
  { id: '2', date: new Date(new Date().setDate(new Date().getDate() - 1)), decision: 'Decided to decline a social invitation for the weekend', reason: 'Felt burnout approaching and needed time to rest and recharge my social batteries.', feeling: 'Relieved and slightly guilty' },
  { id: '3', date: new Date(new Date().setDate(new Date().getDate() - 5)), decision: 'Buy the more expensive, higher quality ergonomic chair', reason: 'My back has been hurting, and investing in my health and comfort while working is a long-term benefit.', feeling: 'Confident and responsible' },
];
