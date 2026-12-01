import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export type UserStats = {
  xp: number;
  solvedTasks: number;
};

const defaultStats: UserStats = { xp: 0, solvedTasks: 0 };

export async function saveUserStats(userId: string, data: Partial<UserStats>): Promise<void> {
  await setDoc(doc(db, 'users', userId), data, { merge: true });
}

export async function getUserStats(userId: string): Promise<UserStats> {
  const snapshot = await getDoc(doc(db, 'users', userId));
  if (!snapshot.exists()) return defaultStats;

  const data = snapshot.data();
  return {
    xp: typeof data.xp === 'number' ? data.xp : 0,
    solvedTasks: typeof data.solvedTasks === 'number' ? data.solvedTasks : 0,
  };
}
