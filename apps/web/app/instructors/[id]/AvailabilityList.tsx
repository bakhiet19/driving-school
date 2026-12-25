'use client';

import BookButton from './BookButton';
import { useAvailability } from '../../../hooks/useAvailability';

function formatDate(value: string) {
    return new Date(value).toLocaleString('de-DE', {
        timeZone: 'Europe/Berlin',
        dateStyle: 'full',
        timeStyle: 'short',
    });
}

export default function AvailabilityList({ instructorId }: { instructorId: string }) {
    const { data: slots, isPending, isError } = useAvailability(instructorId);

    if (isPending) return <p className="mt-8 text-slate-500">Wird geladen...</p>;
    if (isError) return <p className="mt-8 text-red-600">Termine konnten nicht geladen werden.</p>;

    return (
        <>
            {/* Booking Statistics */}
            <section className="my-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Freie Termine</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{slots.length}</p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-blue-700">Buchungsstatus</p>
                    <div className="mt-2 flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span className="font-semibold text-slate-900">
                            {slots.length > 0 ? 'Buchung möglich' : 'Keine Buchung möglich'}
                        </span>
                    </div>
                </div>
            </section>

            {/* Available Slots */}
            <section>
                <div className="mb-5">
                    <h2 className="text-2xl font-bold text-slate-900">Freie Termine</h2>
                    <p className="mt-2 text-sm text-slate-500">
                        Wähle einen passenden Termin für deine Fahrstunde.
                    </p>
                </div>

                {slots.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                            📅
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900">Keine freien Termine</h3>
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
        </>
    );
}