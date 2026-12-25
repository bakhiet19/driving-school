
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useInstructors } from '../../hooks/useInstructors';

export default function InstructorList() {
    const { data, isPending, isError } = useInstructors();

    const [search, setSearch] = useState('');
    const [sortOrder, setSortOrder] = useState('name-asc');

    const instructors = useMemo(() => {
        if (!data) return [];

        const filtered = data.filter((instructor) => {
            const query = search.toLowerCase().trim();

            return (
                instructor.name.toLowerCase().includes(query) ||
                instructor.email.toLowerCase().includes(query)
            );
        });

        return [...filtered].sort((a, b) => {
            return sortOrder === 'name-asc'
                ? a.name.localeCompare(b.name)
                : b.name.localeCompare(a.name);
        });
    }, [data, search, sortOrder]);

    if (isPending) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
                <div className="mx-auto max-w-6xl space-y-8">
                    <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200" />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-56 animate-pulse rounded-2xl bg-slate-200"
                            />
                        ))}
                    </div>
                </div>
            </main>
        );
    }

    if (isError) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
                <div className="mx-auto max-w-6xl rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
                    <h2 className="font-semibold">
                        Ein Fehler ist aufgetreten
                    </h2>
                    <p className="mt-1 text-sm">
                        Fahrlehrer konnten nicht geladen werden.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <header className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                            Unser Team
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Unsere Fahrlehrer
                        </h1>

                        <p className="mt-3 max-w-xl text-slate-500">
                            Finde deinen passenden Fahrlehrer und starte
                            deinen Weg zum Führerschein.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Verfügbare Fahrlehrer
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                            <span className="text-3xl font-bold text-slate-900">
                                {data.length}
                            </span>
                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                Aktuell
                            </span>
                        </div>
                    </div>
                </header>

                {/* Search and Filter */}
                <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="relative flex-1">
                            <svg
                                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <circle cx="11" cy="11" r="7" />
                                <path strokeLinecap="round" d="m16 16 4 4" />
                            </svg>

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Fahrlehrer suchen..."
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                            />
                        </div>

                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                        >
                            <option value="name-asc">Name: A – Z</option>
                            <option value="name-desc">Name: Z – A</option>
                        </select>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm text-slate-500">
                            <span className="font-semibold text-slate-800">
                                {instructors.length}
                            </span>{' '}
                            von {data.length} Fahrlehrern angezeigt
                        </p>

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch('')}
                                className="text-sm font-semibold text-blue-600 transition hover:text-blue-800"
                            >
                                Suche zurücksetzen
                            </button>
                        )}
                    </div>
                </section>

                {/* Instructor Cards */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-slate-900">
                            Unser Team
                        </h2>

                        <span className="text-sm text-slate-500">
                            {instructors.length} Ergebnisse
                        </span>
                    </div>

                    {instructors.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                                🚗
                            </div>

                            <h3 className="text-lg font-semibold text-slate-900">
                                Keine Fahrlehrer gefunden
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Versuche einen anderen Namen oder eine andere E-Mail-Adresse.
                            </p>

                            <button
                                type="button"
                                onClick={() => setSearch('')}
                                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Suche zurücksetzen
                            </button>
                        </div>
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {instructors.map((instructor) => (
                                <Link
                                    key={instructor.id}
                                    href={`/instructors/${instructor.id}`}
                                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                                >
                                    <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-blue-50 transition-all duration-300 group-hover:scale-125 group-hover:bg-blue-100" />

                                    <div className="relative">
                                        <div className="mb-7 flex items-center justify-between">
                                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white shadow-lg shadow-blue-200 transition-transform duration-300 group-hover:scale-105">
                                                {instructor.name.charAt(0).toUpperCase()}
                                            </div>

                                            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                                Fahrlehrer
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                                            {instructor.name}
                                        </h3>

                                        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                                            <svg
                                                className="h-4 w-4 shrink-0"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                            >
                                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                                <path strokeLinecap="round" d="m3 7 9 6 9-6" />
                                            </svg>

                                            <span className="break-all">
                                                {instructor.email}
                                            </span>
                                        </div>

                                        <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                                            <span className="text-sm font-semibold text-slate-600 transition-colors group-hover:text-blue-700">
                                                Profil ansehen
                                            </span>

                                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                                →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
