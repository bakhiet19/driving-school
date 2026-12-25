
import Link from 'next/link';
import BookButton from './BookButton';

const slots = [
    { id: 1, startsAt: '2027-01-05T09:00:00Z' },
    { id: 2, startsAt: '2027-01-05T13:00:00Z' },
];

function formatDate(value: string) {
    return new Date(value).toLocaleString('de-DE', {
        timeZone: 'Europe/Berlin',
        dateStyle: 'full',
        timeStyle: 'short',
    });
}

export default async function InstructorPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-5xl">

                {/* Back Navigation */}
                <Link
                    href="/instructors"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
                >
                    <span className="text-lg">←</span>
                    Alle Fahrlehrer
                </Link>

                {/* Instructor Header */}
                <section className="relative mt-6 overflow-hidden rounded-3xl bg-slate-900 p-7 text-white shadow-xl sm:p-10">
                    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-2xl" />
                    <div className="absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-indigo-500/10 blur-2xl" />

                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-blue-600 text-3xl font-bold shadow-lg shadow-blue-900/40">
                            F
                        </div>

                        <div>
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                Fahrlehrer
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Fahrlehrer Nr. {id}
                            </h1>

                            <p className="mt-2 text-sm text-slate-300">
                                Wähle einen freien Termin und buche deine nächste Fahrstunde.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Booking Statistics */}
                <section className="my-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Freie Termine
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900">
                            {slots.length}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-blue-700">
                            Buchungsstatus
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            <span className="font-semibold text-slate-900">
                                Buchung möglich
                            </span>
                        </div>
                    </div>
                </section>

                {/* Available Slots */}
                <section>
                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-slate-900">
                            Freie Termine
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Wähle einen passenden Termin für deine Fahrstunde.
                        </p>
                    </div>

                    {slots.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                                📅
                            </div>

                            <h3 className="text-lg font-semibold text-slate-900">
                                Keine freien Termine
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Aktuell sind keine freien Fahrstunden verfügbar.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {slots.map((slot) => (
                                <article
                                    key={slot.id}
                                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:p-6"
                                >
                                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                                                📅
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                                    Fahrstunde
                                                </p>

                                                <p className="mt-1 font-semibold text-slate-900">
                                                    {formatDate(slot.startsAt)}
                                                </p>

                                                <p className="mt-1 text-xs text-emerald-600">
                                                    Termin verfügbar
                                                </p>
                                            </div>
                                        </div>

                                        <div className="sm:ml-auto">
                                            <BookButton slotId={slot.id} />
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

            </div>
        </main>
    );
}
