import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth';
import { Link, useSearchParams } from 'react-router-dom';
import { exercises, type Exercise } from '../data/exercises';
import { topics } from '../data/topics';
import { auth } from '../firebase';
import { getPracticeTestResults, getUserStats, savePracticeTestResult, saveUserGrade, saveUserStats, type PracticeTestResult, type PracticeTestResults } from '../services/statsService';
import MathText from './MathText';
import GradeSelector, { gradeStorageKey } from './GradeSelector';

type PracticeTest = { id: string; title: string; description: string; items: Exercise[] };

function buildPracticeTests(items: Exercise[], grade: number | null, topicId: string | null): PracticeTest[] {
  const chunks: Exercise[][] = [];
  for (let index = 0; index < items.length; index += 10) chunks.push(items.slice(index, index + 10));

  return chunks.map((chunk, index) => {
    const uniqueTopics = [...new Set(chunk.map((exercise) => exercise.topicId))];
    const firstTopic = topics.find((topic) => topic.id === uniqueTopics[0]);
    const subject = topicId ? firstTopic?.title ?? 'тема' : uniqueTopics.length === 1 ? firstTopic?.title ?? 'тема' : `${firstTopic?.title ?? 'тема'} та інші теми`;
    return {
      id: `${grade ?? 'all'}-${topicId ?? 'all'}-${index + 1}`,
      title: `Тест ${index + 1}: ${subject}`,
      description: `${chunk.length} питань · ${uniqueTopics.length === 1 ? 'Базові завдання' : `Завдання з ${uniqueTopics.length} тем`}`,
      items: chunk,
    };
  });
}

const testResultsStorageKey = (userId: string | null) => `mathlearn-practice-tests:${userId ?? 'guest'}`;

function readLocalTestResults(userId: string | null): PracticeTestResults {
  try {
    const stored = localStorage.getItem(testResultsStorageKey(userId));
    return stored ? JSON.parse(stored) as PracticeTestResults : {};
  } catch {
    return {};
  }
}

type PracticeSessionProps = {
  test: PracticeTest;
  onBack: () => void;
  onRetry: () => void;
  onComplete: (result: PracticeTestResult) => void;
  getUserId: () => Promise<string>;
};

function PracticeSession({ test, onBack, onRetry, onComplete, getUserId }: PracticeSessionProps) {
  const items = test.items;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [savingAnswer, setSavingAnswer] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const total = items.length;
  const currentExercise = items[currentQuestionIndex];
  const isComplete = currentQuestionIndex >= total;
  const isCorrect = selectedAnswer === currentExercise?.correctAnswer;

  if (isComplete) {
    return (
      <section className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 md:py-16">
        <div className="mt-8 rounded-3xl border border-orange-100 bg-white px-6 py-12 text-center shadow-lg sm:px-12">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-orange-50 text-3xl" aria-hidden="true">🎉</span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">Ти пройшов тест!</h1>
          <p className="mt-3 text-lg text-slate-600">Твій результат: <strong className="text-slate-800">{correctAnswers}/{total}</strong>. Отримано <strong className="text-orange-600">{xpEarned} XP</strong>.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={onBack} className="button button--outline inline-flex items-center justify-center">Повернутися до списку тестів</button>
            <button type="button" onClick={onRetry} className="button button--primary inline-flex items-center justify-center">Спробувати ще раз</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 md:py-14">
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between gap-4 text-sm">
          <span className="font-semibold text-slate-700">{test.title}</span>
          <span className="shrink-0 text-slate-500">Питання {currentQuestionIndex + 1} з {total}</span>
        </div>
        <ProgressBar current={currentQuestionIndex} total={total} />
      </div>

      <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg sm:p-9">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="eyebrow"><span className="eyebrow-dot" /> Питання {currentQuestionIndex + 1}</span>
          <span className="text-sm font-medium text-slate-400">{currentQuestionIndex + 1} / {total}</span>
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
                    .then(() => {
                      setCorrectAnswers((count) => count + 1);
                      setXpEarned((xp) => xp + 10);
                      setSelectedAnswer(option);
                    })
                    .catch(() => {
                      setSaveError(true);
                      setCorrectAnswers((count) => count + 1);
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
                if (currentQuestionIndex + 1 === total) {
                  onComplete({ correctAnswers, totalQuestions: total, xpEarned, completedAt: Date.now() });
                }
                setCurrentQuestionIndex((index) => index + 1);
                setSelectedAnswer(null);
              }}
              className="button button--primary inline-flex items-center justify-center gap-2"
            >
              {currentQuestionIndex + 1 === total ? 'Завершити тест' : 'Далі'} <span aria-hidden="true">→</span>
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
  const [testResults, setTestResults] = useState<PracticeTestResults>({});
  const [testResultsLoading, setTestResultsLoading] = useState(true);
  const [currentTestIndex, setCurrentTestIndex] = useState<number | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [isGradeEditing, setIsGradeEditing] = useState(false);

  useEffect(() => {
    void ensurePracticeUser().then(async (user) => {
      setGradeUserId(user.uid);
      setTestResults(readLocalTestResults(user.uid));
      void getPracticeTestResults(user.uid).then((savedResults) => {
        const mergedResults = { ...readLocalTestResults(user.uid), ...savedResults };
        setTestResults(mergedResults);
        localStorage.setItem(testResultsStorageKey(user.uid), JSON.stringify(mergedResults));
      }).catch((error) => {
        console.error('Не вдалося завантажити результати тестів:', error);
      }).finally(() => setTestResultsLoading(false));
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
      const cachedGrade = Number(localStorage.getItem(gradeStorageKey(null)));
      setGrade(Number.isInteger(cachedGrade) && cachedGrade >= 5 && cachedGrade <= 11 ? cachedGrade : null);
      setTestResults(readLocalTestResults(null));
      setTestResultsLoading(false);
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
  const tests = buildPracticeTests(sessionItems, grade, topicId);
  const showGradeSelector = !gradeLoading && (grade === null || isGradeEditing);

  function completeTest(test: PracticeTest, result: PracticeTestResult) {
    const updatedResults = { ...testResults, [test.id]: result };
    setTestResults(updatedResults);
    try {
      localStorage.setItem(testResultsStorageKey(gradeUserId), JSON.stringify(updatedResults));
    } catch (error) {
      console.error('Не вдалося зберегти результати тестів локально:', error);
    }
    if (gradeUserId) {
      void savePracticeTestResult(gradeUserId, test.id, result).catch((error) => {
        console.error('Не вдалося зберегти результат тесту у Firestore:', error);
      });
    }
  }

  return (
    <div className="w-full">
      {authError && <p role="status" className="mx-auto mt-4 max-w-3xl px-5 text-center text-sm text-amber-700">Не вдалося увійти автоматично. Практику можна продовжити, але прогрес не збережеться, доки не буде з’єднання.</p>}
      {gradeLoading && <p role="status" className="mx-auto max-w-3xl px-5 py-16 text-center text-slate-500">Завантажуємо твій клас…</p>}
      {showGradeSelector && <GradeSelector
        userId={gradeUserId}
        onSaved={(selectedGrade) => { setGrade(selectedGrade); setIsGradeEditing(false); setCurrentTestIndex(null); }}
        onCancel={grade !== null ? () => setIsGradeEditing(false) : undefined}
      />}
      {!gradeLoading && !showGradeSelector && testResultsLoading && <p role="status" className="mx-auto max-w-3xl px-5 py-16 text-center text-slate-500">Завантажуємо список тестів…</p>}
      {!gradeLoading && !showGradeSelector && grade !== null && <div className="mx-auto flex w-full max-w-5xl justify-end px-5 pt-6 sm:px-8">
        <p className="text-sm font-semibold text-slate-600">Твій клас: <span className="text-slate-800">{grade}</span> (<button type="button" onClick={() => { setCurrentTestIndex(null); setIsGradeEditing(true); }} className="font-bold text-orange-600 underline underline-offset-2">Змінити</button>)</p>
      </div>}
      {!gradeLoading && !showGradeSelector && !testResultsLoading && tests.length === 0 && <section className="mx-auto w-full max-w-2xl px-5 py-16 text-center sm:px-8">
        <span className="eyebrow"><span className="eyebrow-dot" /> Практика</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-800">Для цього класу ще немає завдань</h1>
        <p className="mt-3 text-slate-600">Будь ласка, обери інший клас у профілі або відкрий іншу тему.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/profile" className="button button--primary inline-flex items-center justify-center">Змінити клас</Link>
          <Link to="/theory" className="button button--outline inline-flex items-center justify-center">Обрати іншу тему</Link>
        </div>
      </section>}
      {!gradeLoading && !showGradeSelector && !testResultsLoading && tests.length > 0 && currentTestIndex === null && <section className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 md:py-14">
        <header className="mb-8 text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-orange-500">Тренуйся короткими підходами</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">Обери тест</h1>
          <p className="mt-3 text-slate-500">{grade ? `${grade} клас · ` : ''}{tests.length} {tests.length === 1 ? 'тест доступний' : 'тести доступні'}</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tests.map((test, index) => {
            const result = testResults[test.id];
            return <button key={test.id} type="button" onClick={() => { setRetryCount(0); setCurrentTestIndex(index); }} className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-orange-50 text-xl" aria-hidden="true">📝</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${result ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{result ? '✓ Пройдено' : 'Не пройдено'}</span>
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-slate-800">{test.title}</h2>
              <p className="mt-1 text-sm text-slate-500">{test.description}</p>
              {result && <p className="mt-3 text-sm font-semibold text-emerald-700">Останній результат: {result.correctAnswers}/{result.totalQuestions}</p>}
              <span className="mt-5 inline-flex font-bold text-orange-600">{result ? 'Пройти ще раз' : 'Почати тест'} <span className="ml-2" aria-hidden="true">→</span></span>
            </button>;
          })}
        </div>
      </section>}
      {!gradeLoading && !showGradeSelector && !testResultsLoading && currentTestIndex !== null && tests[currentTestIndex] && <PracticeSession
        key={`${tests[currentTestIndex].id}-${retryCount}`}
        test={tests[currentTestIndex]}
        onBack={() => setCurrentTestIndex(null)}
        onRetry={() => setRetryCount((count) => count + 1)}
        onComplete={(result) => completeTest(tests[currentTestIndex], result)}
        getUserId={async () => (await ensurePracticeUser()).uid}
      />}
    </div>
  );
}
