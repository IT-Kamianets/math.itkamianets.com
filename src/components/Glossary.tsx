import { useMemo, useState } from 'react';
import { glossary } from '../data/glossary';

export default function Glossary() {
  const [query, setQuery] = useState('');
  const filteredTerms = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('uk');
    if (!normalizedQuery) return glossary;
    return glossary.filter(({ term, definition, example }) =>
      `${term} ${definition} ${example}`.toLocaleLowerCase('uk').includes(normalizedQuery),
    );
  }, [query]);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 md:py-14">
      <header className="mx-auto mb-9 max-w-3xl text-center">
        <span className="eyebrow"><span className="eyebrow-dot" /> Математичний словник</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">Глосарій</h1>
        <p className="mt-3 text-slate-600">Основні математичні поняття з короткими поясненнями та прикладами.</p>
      </header>

      <label className="mx-auto mb-8 block max-w-2xl">
        <span className="sr-only">Пошук термінів</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Знайти термін або пояснення…"
          className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-800 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
        />
      </label>

      {filteredTerms.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTerms.map(({ term, definition, example }) => (
            <article key={term} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <h2 className="text-xl font-bold text-slate-800">{term}</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{definition}</p>
              <p className="mt-4 rounded-xl bg-orange-50 px-4 py-3 text-sm leading-relaxed text-orange-900"><span className="font-bold">Приклад: </span>{example}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-white px-5 py-12 text-center text-slate-500 shadow-sm">За запитом «{query}» нічого не знайдено.</p>
      )}
    </section>
  );
}
