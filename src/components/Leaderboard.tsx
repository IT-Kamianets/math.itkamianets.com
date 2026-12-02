import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Link } from 'react-router-dom';
import { auth } from '../firebase';
import { getLeagueByXp, getLeagueLeaderboard, getUserStats, type LeaderboardEntry } from '../services/statsService';

export default function Leaderboard() {
  const [user, setUser] = useState<User | null>(null);
  const [league, setLeague] = useState(getLeagueByXp(0));
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);
    setLoading(true);
    setError(false);
    try {
      const stats = currentUser ? await getUserStats(currentUser.uid) : { xp: 0 };
      const currentLeague = getLeagueByXp(stats.xp);
      setLeague(currentLeague);
      setEntries(await getLeagueLeaderboard(currentLeague.name));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }), []);

  const myRank = user ? entries.findIndex((entry) => entry.id === user.uid) : -1;

  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 md:py-14">
      <header className="mb-7 text-center">
        <span className="text-sm font-bold uppercase tracking-wider text-orange-500">Змагайся та зростай</span>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">🏆 Рейтинг</h1>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-5 py-2 font-extrabold text-orange-800 shadow-sm">
          <span aria-hidden="true">{league.icon}</span>{league.name} ліга
        </p>
        <p className="mt-3 text-slate-500">Збирай XP, піднімайся в таблиці та переходь до наступної ліги.</p>
      </header>

      {!user && <p className="mb-5 rounded-xl bg-blue-50 p-4 text-center text-sm font-semibold text-blue-800">Ти переглядаєш Бронзову лігу. <Link className="underline" to="/profile">Увійди у профілі</Link>, щоб зберігати свій рейтинг.</p>}
      {error && <p role="alert" className="mb-5 rounded-xl bg-rose-50 p-4 text-center text-sm font-semibold text-rose-700">Не вдалося завантажити рейтинг. Перевір з’єднання та спробуй ще раз.</p>}

      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg">
        <div className="grid grid-cols-[3rem_3rem_minmax(0,1fr)_5rem] gap-3 bg-slate-50 px-4 py-3 text-xs font-bold uppercase tracking-wide text-slate-500 sm:grid-cols-[4rem_3.5rem_minmax(0,1fr)_7rem] sm:px-6">
          <span>Місце</span><span aria-label="Аватар">👤</span><span>Ім’я</span><span className="text-right">XP</span>
        </div>
        {loading ? <p className="p-10 text-center text-slate-500">Завантажуємо рейтинг…</p> : entries.length ? entries.map((entry, index) => {
          const promotion = index < 3;
          const danger = index >= Math.max(3, entries.length - 3) && !promotion;
          return <div key={entry.id} className={`grid grid-cols-[3rem_3rem_minmax(0,1fr)_5rem] items-center gap-3 border-t border-slate-100 px-4 py-3 sm:grid-cols-[4rem_3.5rem_minmax(0,1fr)_7rem] sm:px-6 ${promotion ? 'bg-emerald-50/80' : danger ? 'bg-rose-50/80' : 'bg-white'} ${entry.id === user?.uid ? 'ring-2 ring-inset ring-orange-300' : ''}`}>
            <span className={`font-extrabold ${promotion ? 'text-emerald-700' : danger ? 'text-rose-600' : 'text-slate-500'}`}>{index < 3 ? ['🥇', '🥈', '🥉'][index] : index + 1}</span>
            {entry.photoURL ? <img src={entry.photoURL} alt="" referrerPolicy="no-referrer" className="size-10 rounded-full object-cover" /> : <span className="grid size-10 place-items-center rounded-full bg-orange-100 text-xl" aria-hidden="true">🧑‍🎓</span>}
            <span className="truncate font-bold text-slate-800">{entry.name}{entry.id === user?.uid && <span className="ml-2 text-xs font-semibold text-orange-600">(ти)</span>}</span>
            <span className="text-right font-extrabold text-orange-600">{entry.xp} <span className="text-xs">XP</span></span>
          </div>;
        }) : <p className="p-10 text-center text-slate-500">У цій лізі поки немає учасників. Час стати першим! ✨</p>}
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm font-semibold"><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700">🟢 Топ-3 — підвищення</span><span className="rounded-full bg-rose-50 px-3 py-1.5 text-rose-700">🔴 Нижні місця — зона ризику</span></div>
      {myRank >= 0 && <p className="mt-5 text-center text-sm text-slate-500">Твоє місце: <strong className="text-slate-800">{myRank + 1} з {entries.length}</strong></p>}
    </section>
  );
}
