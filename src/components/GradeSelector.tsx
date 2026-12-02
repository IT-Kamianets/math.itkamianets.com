import { useState } from 'react';
import { saveUserGrade } from '../services/statsService';

type GradeSelectorProps = {
  userId: string | null;
  onSaved: (grade: number) => void;
  onCancel?: () => void;
};

export const gradeStorageKey = (userId: string | null) => `mathlearn-grade:${userId ?? 'guest'}`;

export default function GradeSelector({ userId, onSaved, onCancel }: GradeSelectorProps) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function chooseGrade(grade: number) {
    setSaving(true);
    setError(null);
    try {
      localStorage.setItem(gradeStorageKey(userId), String(grade));
      if (userId) {
        try {
          await saveUserGrade(userId, grade);
        } catch (saveError) {
          console.error('Не вдалося синхронізувати клас із Firestore:', saveError);
        }
      }
      onSaved(grade);
    } catch {
      setError('Не вдалося зберегти клас на цьому пристрої. Перевір налаштування браузера та спробуй ще раз.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/55 px-4 py-8" role="dialog" aria-modal="true" aria-labelledby="grade-selector-title">
      <section className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <span className="text-sm font-bold uppercase tracking-wider text-orange-500">Налаштуй навчання</span>
        <h2 id="grade-selector-title" className="mt-2 text-2xl font-extrabold text-slate-800 sm:text-3xl">Обери свій клас</h2>
        <p className="mt-2 text-slate-500">Підберемо завдання відповідного рівня.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[5, 6, 7, 8, 9, 10, 11].map((grade) => <button key={grade} type="button" disabled={saving} onClick={() => void chooseGrade(grade)} className="rounded-2xl border-2 border-orange-100 bg-orange-50 px-4 py-5 text-lg font-extrabold text-orange-700 transition hover:-translate-y-0.5 hover:border-orange-400 hover:bg-orange-100 disabled:cursor-wait disabled:opacity-60">{grade} клас</button>)}
        </div>
        {error && <p role="alert" className="mt-4 text-sm font-semibold text-rose-700">{error}</p>}
        {saving && <p role="status" className="mt-4 text-sm text-slate-500">Зберігаємо твій клас…</p>}
        {onCancel && <button type="button" onClick={onCancel} disabled={saving} className="mt-5 text-sm font-bold text-slate-500 underline underline-offset-4">Скасувати</button>}
      </section>
    </div>
  );
}
