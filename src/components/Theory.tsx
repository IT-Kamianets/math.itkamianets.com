import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { topics } from '../data/topics';

function TopicList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('uk');
  const filteredTopics = topics
    .filter((topic) => !normalizedQuery || topic.title.toLocaleLowerCase('uk').includes(normalizedQuery))
    .filter((topic) => selectedGrade === 'all' || topic.grade === selectedGrade)
    .sort((a, b) => {
      const gradeOrder = sortOrder === 'asc' ? a.grade - b.grade : b.grade - a.grade;
      return gradeOrder || a.title.localeCompare(b.title, 'uk');
    });

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl">Теорія математики</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Обирай тему, щоб повторити головні правила, поняття та формули.
        </p>
      </header>

      <div className="mb-8 rounded-3xl border border-slate-100 bg-white p-5 shadow-md sm:p-6">
        <label htmlFor="theory-search" className="sr-only">Пошук тем</label>
        <div className="relative">
          <svg className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          <input id="theory-search" type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Знайти тему…" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100" />
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Фільтр за класом">
            {(['all', 5, 6, 7, 8, 9, 10, 11] as const).map((gradeOption) => {
              const active = selectedGrade === gradeOption;
              return <button key={gradeOption} type="button" aria-pressed={active} onClick={() => setSelectedGrade(gradeOption)} className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${active ? 'bg-orange-500 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700'}`}>{gradeOption === 'all' ? 'Всі' : gradeOption}</button>;
            })}
          </div>
          <button type="button" onClick={() => setSortOrder((current) => current === 'asc' ? 'desc' : 'asc')} className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-orange-300 hover:text-orange-700 sm:self-auto" aria-label={`Сортування за класом: ${sortOrder === 'asc' ? 'від 5 до 11' : 'від 11 до 5'}`}>
            Клас: {sortOrder === 'asc' ? '5 → 11' : '11 → 5'} <span aria-hidden="true">↕</span>
          </button>
        </div>
      </div>

      {filteredTopics.length > 0 ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTopics.map((topic) => (
          <Link
            key={topic.id}
            to={`/theory/${topic.id}`}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-orange-50 text-xl font-bold text-orange-500" aria-hidden="true">π</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{topic.grade} клас</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800 transition-colors group-hover:text-orange-600">{topic.title}</h2>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">Відкрий коротке пояснення та основні формули теми.</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600">
              Читати теорію <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div> : <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm">
        <span className="text-3xl" aria-hidden="true">🔎</span>
        <p className="mt-3 font-semibold text-slate-600">За вашим запитом нічого не знайдено. Спробуйте змінити фільтри.</p>
      </div>}
    </section>
  );
}

function TopicDetail({ topicId }: { topicId: string }) {
  const topic = topics.find((item) => item.id === topicId);

  if (!topic) {
    return (
      <section className="mx-auto w-full max-w-3xl px-5 py-16 text-center sm:px-8">
        <span className="eyebrow"><span className="eyebrow-dot" /> Теорія математики</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-800">Тему не знайдено</h1>
        <p className="mt-3 text-slate-600">Схоже, такого уроку поки немає.</p>
        <Link to="/theory" className="button button--outline mt-6 inline-flex items-center justify-center">До всіх тем</Link>
      </section>
    );
  }

  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 md:py-14">
      <Link to="/theory" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-orange-600">
        <span aria-hidden="true">←</span> Усі теми
      </Link>

      <div className="mt-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-lg sm:p-10 md:p-12">
        <span className="eyebrow"><span className="eyebrow-dot" /> {topic.grade} клас · Теорія</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">{topic.title}</h1>
        <div className="theory-prose mt-7 text-base leading-8 text-slate-600 sm:text-lg">
          <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeRaw, rehypeKatex]}>
            {topic.content}
          </ReactMarkdown>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-7">
          <Link
            to={`/practice?topic=${encodeURIComponent(topic.id)}`}
            className="button button--primary inline-flex items-center justify-center gap-2"
          >
            Перейти до практики <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Theory() {
  const { topicId } = useParams();
  return topicId ? <TopicDetail topicId={topicId} /> : <TopicList />;
}
