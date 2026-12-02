import { doc, getDoc, getDocs, collection, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

export const leagues = [
  { name: 'Бронзова', icon: '🥉', minXp: 0, color: 'amber' },
  { name: 'Срібна', icon: '🥈', minXp: 100, color: 'slate' },
  { name: 'Золота', icon: '🥇', minXp: 300, color: 'yellow' },
  { name: 'Сапфірова', icon: '💠', minXp: 600, color: 'blue' },
  { name: 'Рубінова', icon: '🔴', minXp: 1000, color: 'red' },
  { name: 'Смарагдова', icon: '💚', minXp: 1500, color: 'emerald' },
  { name: 'Аметистова', icon: '🟣', minXp: 2100, color: 'violet' },
  { name: 'Перлинна', icon: '⚪', minXp: 2800, color: 'stone' },
  { name: 'Обсидіанова', icon: '⚫', minXp: 3600, color: 'zinc' },
  { name: 'Діамантова', icon: '💎', minXp: 4500, color: 'cyan' },
] as const;

export function getLeagueByXp(xp: number) {
  return [...leagues].reverse().find((league) => xp >= league.minXp) ?? leagues[0];
}

export function getNextLeagueInfo(xp: number) {
  const currentIndex = leagues.findIndex((league) => league.name === getLeagueByXp(xp).name);
  const next = leagues[currentIndex + 1];
  return next
    ? { league: next, xpRemaining: Math.max(0, next.minXp - xp), progress: Math.min(100, ((xp - leagues[currentIndex].minXp) / (next.minXp - leagues[currentIndex].minXp)) * 100) }
    : { league: null, xpRemaining: 0, progress: 100 };
}

export type UserStats = {
  xp: number;
  solvedTasks: number;
  league: string;
  grade: number | null;
};

const defaultStats: UserStats = { xp: 0, solvedTasks: 0, league: leagues[0].name, grade: null };

export async function saveUserStats(userId: string, data: Partial<UserStats>): Promise<void> {
  console.info('Збереження статистики у Firestore: початок', { userId, xp: data.xp });
  try {
    const current = await getDoc(doc(db, 'users', userId));
    const xp = data.xp ?? (typeof current.data()?.xp === 'number' ? current.data()!.xp : 0);
    const savedGrade = current.data()?.grade;
    const user = auth.currentUser;
    await setDoc(doc(db, 'users', userId), {
      ...data,
      league: getLeagueByXp(xp).name,
      grade: data.grade ?? (typeof savedGrade === 'number' ? savedGrade : null),
      ...(user?.uid === userId ? {
        displayName: user.displayName?.trim() || 'Учень',
        photoURL: user.photoURL ?? '',
      } : {}),
    }, { merge: true });
    console.info('Збереження статистики у Firestore: успішно', { userId, xp });
  } catch (error) {
    const details = error instanceof Error ? error : new Error(String(error));
    const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : 'unknown';
    console.error('ПОМИЛКА ЗБЕРЕЖЕННЯ СТАТИСТИКИ У FIRESTORE:', code, details.message, { userId, xp: data.xp, error });
    throw error;
  }
}

export async function getUserStats(userId: string): Promise<UserStats> {
  const snapshot = await getDoc(doc(db, 'users', userId));
  if (!snapshot.exists()) return defaultStats;

  const data = snapshot.data();
  return {
    xp: typeof data.xp === 'number' ? data.xp : 0,
    solvedTasks: typeof data.solvedTasks === 'number' ? data.solvedTasks : 0,
    league: typeof data.league === 'string' ? data.league : getLeagueByXp(typeof data.xp === 'number' ? data.xp : 0).name,
    grade: typeof data.grade === 'number' && data.grade >= 5 && data.grade <= 11 ? data.grade : null,
  };
}

export async function saveUserGrade(userId: string, grade: number): Promise<void> {
  if (!Number.isInteger(grade) || grade < 5 || grade > 11) throw new Error('Клас має бути від 5 до 11.');
  await setDoc(doc(db, 'users', userId), { grade }, { merge: true });
}

export type PracticeTestResult = {
  correctAnswers: number;
  totalQuestions: number;
  xpEarned: number;
  completedAt: number;
};

export type PracticeTestResults = Record<string, PracticeTestResult>;

export async function getPracticeTestResults(userId: string): Promise<PracticeTestResults> {
  const snapshot = await getDoc(doc(db, 'users', userId));
  const results = snapshot.data()?.practiceTests;
  return results && typeof results === 'object' ? results as PracticeTestResults : {};
}

export async function savePracticeTestResult(userId: string, testId: string, result: PracticeTestResult): Promise<void> {
  const userRef = doc(db, 'users', userId);
  const snapshot = await getDoc(userRef);
  const previous = snapshot.data()?.practiceTests;
  await setDoc(userRef, {
    practiceTests: {
      ...(previous && typeof previous === 'object' ? previous : {}),
      [testId]: result,
    },
  }, { merge: true });
}

export type LeaderboardEntry = { id: string; name: string; photoURL: string; xp: number };

export async function getLeagueLeaderboard(leagueName: string): Promise<LeaderboardEntry[]> {
  const snapshot = await getDocs(collection(db, 'users'));
  return snapshot.docs
    .map((userDoc) => {
      const data = userDoc.data();
      const xp = typeof data.xp === 'number' ? data.xp : 0;
      return {
        id: userDoc.id,
        name: typeof data.displayName === 'string' && data.displayName.trim() ? data.displayName.trim() : 'Учень',
        photoURL: typeof data.photoURL === 'string' ? data.photoURL : '',
        xp,
        league: getLeagueByXp(xp).name,
      };
    })
    .filter((entry) => entry.league === leagueName)
    .sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name, 'uk'));
}
