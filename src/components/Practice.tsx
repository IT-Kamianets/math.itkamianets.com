import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth';
import { Link, useSearchParams } from 'react-router-dom';
import { exercises, type Exercise } from '../data/exercises';
import { topics } from '../data/topics';
import { auth } from '../firebase';
import { getUserStats, saveUserGrade, saveUserStats } from '../services/statsService';
import MathText from './MathText';
import GradeSelector, { gradeStorageKey } from './GradeSelector';

type PracticeSessionProps = {
  items: Exercise[];
  topicTitle?: string;
  getUserId: () => Promise<string>;
};

function PracticeSession({ items, topicTitle, getUserId }: PracticeSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [savingAnswer, setSavingAnswer] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const total = items.length;
  const currentExercise = items[currentIndex];
  const isComplete = currentIndex >= total;
  const isCorrect = selectedAnswer === currentExercise?.correctAnswer;
  if (total === 0) {
    return (
      <section className="mx-auto w-full max-w-2xl px-5 py-16 text-center sm:px-8">
        <span className="eyebrow"><span className="eyebrow-dot" /> Практика</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-800">Для цієї теми ще немає завдань</h1>
        <Link to="/theory" className="button button--outline mt-7 inline-flex items-center justify-center">Обрати іншу тему</Link>
      </section>
    );
  }

  if (isComplete) {
    return (
      <section className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 md:py-16">
        <ProgressBar current={total} total={total} />
        <div className="mt-8 rounded-3xl border border-orange-100 bg-white px-6 py-12 text-center shadow-lg sm:px-12">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-orange-50 text-3xl" aria-hidden="true">🎉</span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">Вітаємо, ви пройшли рівень!</h1>
          <p className="mt-3 text-slate-600">
            {topicTitle ? `Тему «${topicTitle}» завершено.` : 'Усі завдання завершено.'} Чудова робота!
          </p>
          <Link to="/" className="button button--primary mt-8 inline-flex items-center justify-center">Повернутися на головну</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 md:py-14">
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between gap-4 text-sm">
          <span className="font-semibold text-slate-700">{topicTitle ? `Практика · ${topicTitle}` : 'Практика математики'}</span>
          <span className="shrink-0 text-slate-500">Залишилося {total - currentIndex} з {total}</span>
        </div>
        <ProgressBar current={currentIndex} total={total} />
      </div>

      <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg sm:p-9">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="eyebrow"><span className="eyebrow-dot" /> Завдання {currentIndex + 1}</span>
          <span className="text-sm font-medium text-slate-400">{currentIndex + 1} / {total}</span>
        </div>

        <h1 className="text-xl font-bold leading-relaxed text-slate-800 sm:text-2xl">
          <MathText text={currentExercise.question} />
        </h1>

        <div className="mt-7 grid gap-3">
          {currentExercise.options.map((option) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption = option === currentExercise.correctAnswer;
            const showCorrectOption = selectedAnswer !== null && !isCorrect && isCorrectOption;
            const stateClass = selectedAnswer === null
              ? 'border-slate-200 bg-white hover:border-orange-300 hover:bg-orange-50/50'
              : isSelected && isCorrect
                ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                : isSelected
                  ? 'border-rose-500 bg-rose-50 text-rose-800'
                  : showCorrectOption
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-white text-slate-500';

            return (
              <button
                key={option}
                type="button"
                disabled={selectedAnswer !== null || savingAnswer}
                aria-pressed={isSelected}
                onClick={() => {
                  if (option !== currentExercise.correctAnswer) {
                    setSelectedAnswer(option);
                    return;
                  }

                  setSavingAnswer(true);
                  setSaveError(false);
                  void getUserId()
                    .then((userId) => getUserStats(userId).then((stats) => ({ userId, stats })))
                    .then(({ userId, stats }) => saveUserStats(userId, {
                      xp: stats.xp + 10,
                      solvedTasks: stats.solvedTasks + 1,
                    }))
                    .then(() => setSelectedAnswer(option))
                    .catch(() => {
                      setSaveError(true);
                      setSelectedAnswer(option);
                    })
                    .finally(() => setSavingAnswer(false));
                }}
                className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:cursor-default ${stateClass}`}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-500" aria-hidden="true">
                  {String.fromCharCode(65 + currentExercise.options.indexOf(option))}
                </span>
                <span><MathText text={option} /></span>
              </button>
            );
          })}
        </div>

        {selectedAnswer !== null && (
          <div
            role="status"
            className={`mt-6 rounded-2xl p-4 ${isCorrect ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}`}
          >
            <p className="font-bold">{isCorrect ? 'Правильно!' : 'Цього разу не вийшло. Ось пояснення:'}</p>
            <p className="mt-1 text-sm leading-relaxed"><MathText text={currentExercise.explanation} /></p>
          </div>
        )}

        {saveError && <p role="alert" className="mt-5 text-sm font-medium text-rose-700">Не вдалося зберегти прогрес. Перевір з’єднання та спробуй ще раз.</p>}
        {savingAnswer && <p role="status" className="mt-5 text-sm text-slate-500">Зберігаємо прогрес…</p>}

        {selectedAnswer !== null && (
          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setCurrentIndex((index) => index + 1);
                setSelectedAnswer(null);
              }}
              className="button button--primary inline-flex items-center justify-center gap-2"
            >
              Далі <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </article>
    </section>
  );
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  const percentage = total === 0 ? 0 : (current / total) * 100;

  return (
    <div
      className="h-2.5 overflow-hidden rounded-full bg-slate-200"
      role="progressbar"
      aria-label="Прогрес виконання завдань"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
    >
      <div className="h-full rounded-full bg-orange-500 transition-[width] duration-300" style={{ width: `${percentage}%` }} />
    </div>
  );
}

let practiceUserPromise: Promise<User> | null = null;
let authInitialized = false;

async function createAnonymousUser(): Promise<User> {
  try {
    const { user } = await signInAnonymously(auth);
    return user;
  } catch (error) {
    const details = error instanceof Error ? error : new Error(String(error));
    const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : 'unknown';
    console.error('ПОМИЛКА АНОНІМНОГО ВХОДУ:', code, details.message, error);
    throw error;
  }
}

function ensurePracticeUser(): Promise<User> {
  if (auth.currentUser) return Promise.resolve(auth.currentUser);
  if (practiceUserPromise) return practiceUserPromise;
  if (authInitialized) return createAnonymousUser();

  practiceUserPromise = new Promise<User>((resolve, reject) => {
    let unsubscribe = () => {};
    unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      authInitialized = true;
      if (user) {
        resolve(user);
      } else {
        void createAnonymousUser().then(resolve, reject);
      }
    }, (error) => {
      unsubscribe();
      reject(error);
    });
  }).then((user) => {
    practiceUserPromise = null;
    return user;
  }, (error: unknown) => {
    practiceUserPromise = null;
    throw error;
  });
  return practiceUserPromise;
}

export default function Practice() {
  const [authError, setAuthError] = useState(false);
  const [gradeLoading, setGradeLoading] = useState(true);
  const [gradeUserId, setGradeUserId] = useState<string | null>(null);
  const [grade, setGrade] = useState<number | null>(null);

  useEffect(() => {
    void ensurePracticeUser().then(async (user) => {
      setGradeUserId(user.uid);
      try {
        const stats = await getUserStats(user.uid);
        let selectedGrade = stats.grade;
        if (selectedGrade === null) {
          const cached = Number(localStorage.getItem(gradeStorageKey(user.uid)));
          if (Number.isInteger(cached) && cached >= 5 && cached <= 11) {
            selectedGrade = cached;
            void saveUserGrade(user.uid, cached).catch((error) => {
              console.error('Не вдалося синхронізувати клас із Firestore:', error);
            });
          }
        }
        setGrade(selectedGrade);
      } catch (error) {
        // Keep the signed-in user's ID so GradeSelector can still render if stats are unavailable.
        console.error('Не вдалося завантажити клас користувача:', error);
        setGrade(null);
      }
    }).catch(() => {
      setAuthError(true);
      setGradeUserId(null);
      setGrade(null);
    }).finally(() => setGradeLoading(false));
  }, []);

  const [searchParams] = useSearchParams();
  const topicId = searchParams.get('topic');
  const selectedTopic = topics.find((topic) => topic.id === topicId);

  if (topicId && !selectedTopic) {
    return (
      <section className="mx-auto w-full max-w-2xl px-5 py-16 text-center sm:px-8">
        <span className="eyebrow"><span className="eyebrow-dot" /> Практика математики</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-800">Тему не знайдено</h1>
        <p className="mt-3 text-slate-600">Обери тему зі списку, щоб перейти до відповідних завдань.</p>
        <Link to="/theory" className="button button--outline mt-7 inline-flex items-center justify-center">До теорії</Link>
      </section>
    );
  }

  const gradeRange = grade === null ? null : grade >= 10 ? [grade, grade] : [grade - 1, grade + 1];
  const sessionItems = exercises.filter((exercise) =>
    (gradeRange === null || (exercise.grade >= gradeRange[0] && exercise.grade <= gradeRange[1]))
      && (!topicId || exercise.topicId === topicId),
  );
  const showGradeSelector = !gradeLoading && grade === null && gradeUserId !== null;

  return (
    <div className="w-full">
      {authError && <p role="status" className="mx-auto mt-4 max-w-3xl px-5 text-center text-sm text-amber-700">Не вдалося увійти автоматично. Практику можна продовжити, але прогрес не збережеться, доки не буде з’єднання.</p>}
      {gradeLoading && <p role="status" className="mx-auto max-w-3xl px-5 py-16 text-center text-slate-500">Завантажуємо твій клас…</p>}
      {showGradeSelector && <GradeSelector userId={gradeUserId!} onSaved={setGrade} />}
      {!gradeLoading && !showGradeSelector && (sessionItems.length ? <PracticeSession
        key={`${topicId ?? 'all-topics'}-${grade ?? 'all-grades'}`}
        items={sessionItems}
        topicTitle={selectedTopic?.title}
        getUserId={async () => (await ensurePracticeUser()).uid}
      /> : <section className="mx-auto w-full max-w-2xl px-5 py-16 text-center sm:px-8">
        <span className="eyebrow"><span className="eyebrow-dot" /> Практика</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-800">Для цього класу ще немає завдань</h1>
        <p className="mt-3 text-slate-600">Будь ласка, обери інший клас у профілі або відкрий іншу тему.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/profile" className="button button--primary inline-flex items-center justify-center">Змінити клас</Link>
          <Link to="/theory" className="button button--outline inline-flex items-center justify-center">Обрати іншу тему</Link>
        </div>
      </section>)}
    </div>
  );
}
