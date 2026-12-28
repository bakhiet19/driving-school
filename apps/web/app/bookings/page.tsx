
'use client';

import Link from 'next/link';
import {
    CalendarDays,
    CarFront,
    Clock3,
    LogIn,
    RefreshCw,
    ShieldCheck,
    XCircle,
    CheckCircle2,
    CalendarCheck,
} from 'lucide-react';

import { useMe } from '../../hooks/useMe';
import { useBookings } from '../../hooks/useBookings';
import { useCancelBooking } from '../../hooks/useCancelBooking';

function formatDate(value: string) {
    return new Date(value).toLocaleString('de-DE', {
        timeZone: 'Europe/Berlin',
        dateStyle: 'full',
        timeStyle: 'short',
    });
}

// Loading Skeleton
function BookingsSkeleton() {
    return (
        <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-8">
            <div className="mx-auto max-w-5xl animate-pulse space-y-8">
                <div className="space-y-3">
                    <div className="h-5 w-28 rounded-full bg-slate-200" />
                    <div className="h-10 w-64 rounded-lg bg-slate-200" />
                    <div className="h-4 w-80 max-w-full rounded bg-slate-200" />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="h-28 rounded-2xl border border-slate-200 bg-white"
                        />
                    ))}
                </div>

                <div className="space-y-4">
                    {[1, 2].map((item) => (
                        <div
                            key={item}
                            className="h-28 rounded-2xl border border-slate-200 bg-white"
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}

// Not Authenticated
function LoginRequired() {
    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16">
            <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/50 sm:p-10">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50">
                    <ShieldCheck size={38} className="text-blue-600" />
                </div>

                <h1 className="mt-7 text-2xl font-extrabold tracking-tight text-slate-900">
                    Anmeldung erforderlich
                </h1>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                    Bitte melde dich zuerst an, um deine Fahrstunden und
                    Buchungen einzusehen und zu verwalten.
                </p>

                <Link
                    href="/login"
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                    <LogIn size={18} />
                    Jetzt anmelden
                </Link>

                <Link
                    href="/"
                    className="mt-5 inline-block text-sm font-semibold text-slate-500 transition hover:text-blue-600"
                >
                    Zurück zur Startseite
                </Link>
            </div>
        </main>
    );
}

// Error State
function ErrorState({ onRetry }: { onRetry: () => void }) {
    return (
        <div className="rounded-2xl border border-red-100 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
                <XCircle size={32} className="text-red-500" />
            </div>

            <h2 className="mt-5 text-lg font-bold text-slate-900">
                Buchungen konnten nicht geladen werden
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Es ist ein Fehler aufgetreten. Bitte versuche es erneut.
            </p>

            <button
                onClick={onRetry}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
                <RefreshCw size={16} />
                Erneut versuchen
            </button>
        </div>
    );
}

// Cancel Button
function CancelButton({ bookingId }: { bookingId: number }) {
    const cancel = useCancelBooking();

    return (
        <div className="sm:ml-4 sm:text-right">
            <button
                onClick={() => cancel.mutate(bookingId)}
                disabled={cancel.isPending}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-red-600 transition hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {cancel.isPending ? (
                    <>
                        <RefreshCw size={15} className="animate-spin" />
                        Storniere...
                    </>
                ) : (
                    <>
                        <XCircle size={16} />
                        Stornieren
                    </>
                )}
            </button>

            {cancel.isError && (
                <p className="mt-2 text-xs text-red-600">
                    {cancel.error.message}
                </p>
            )}
        </div>
    );
}

export default function BookingsPage() {
    const {
        data: user,
        isPending: isUserPending,
        isError: isUserError,
        refetch: refetchUser,
    } = useMe();

    const {
        data: bookings,
        isPending: isBookingsPending,
        isError: isBookingsError,
        refetch: refetchBookings,
    } = useBookings();

    // 1. Check authentication loading
    if (isUserPending) {
        return <BookingsSkeleton />;
    }

    // 2. Authentication request failed
    if (isUserError) {
        return (
            <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4">
                <div className="max-w-md text-center">
                    <XCircle size={40} className="mx-auto text-red-500" />
                    <h1 className="mt-4 text-xl font-bold text-slate-900">
                        Verbindung fehlgeschlagen
                    </h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Dein Anmeldestatus konnte nicht überprüft werden.
                    </p>
                    <button
                        onClick={() => refetchUser()}
                        className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
                    >
                        Erneut versuchen
                    </button>
                </div>
            </main>
        );
    }

    // 3. User is not authenticated
    if (!user) {
        return <LoginRequired />;
    }

    // 4. Bookings loading
    if (isBookingsPending) {
        return <BookingsSkeleton />;
    }

    // 5. Bookings request failed
    if (isBookingsError) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-5xl">
                    <ErrorState onRetry={() => refetchBookings()} />
                </div>
            </main>
        );
    }

    // 6. Statistics
    const confirmedCount = bookings.filter(
        (booking) => booking.status === 'CONFIRMED'
    ).length;

    const canceledCount = bookings.filter(
        (booking) => booking.status === 'CANCELED'
    ).length;

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-10">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                        <CalendarCheck size={16} />
                        Mein Bereich
                    </div>

                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        Meine Buchungen
                    </h1>

                    <p className="mt-3 text-slate-500">
                        Hallo {user.name}, hier findest du alle deine Fahrstunden
                        und deren aktuellen Status.
                    </p>
                </div>

                {/* Statistics */}
                <div className="mb-10 grid gap-4 sm:grid-cols-3">

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-slate-500">
                                Gesamtbuchungen
                            </p>
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                                <CalendarDays size={22} className="text-blue-600" />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-extrabold text-slate-900">
                            {bookings.length}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                            Alle deine Buchungen
                        </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-emerald-700">
                                Bestätigt
                            </p>
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                                <CheckCircle2 size={22} className="text-emerald-600" />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-extrabold text-emerald-600">
                            {confirmedCount}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                            Aktive Fahrstunden
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-slate-500">
                                Storniert
                            </p>
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                                <XCircle size={22} className="text-slate-500" />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-extrabold text-slate-700">
                            {canceledCount}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                            Stornierte Fahrstunden
                        </p>
                    </div>
                </div>

                {/* Bookings List */}
                <section>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-extrabold text-slate-900">
                                Buchungsübersicht
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Verwalte deine gebuchten Fahrstunden.
                            </p>
                        </div>

                        <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
                            {bookings.length} Einträge
                        </span>
                    </div>

                    {bookings.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                                <CarFront size={32} className="text-blue-600" />
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-slate-900">
                                Noch keine Buchungen
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                Du hast bisher keine Fahrstunden gebucht.
                                Entdecke unsere Fahrlehrer und vereinbare deine
                                erste Fahrstunde.
                            </p>

                            <Link
                                href="/instructors"
                                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                            >
                                Fahrlehrer entdecken
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {bookings.map((booking) => {
                                const isConfirmed = booking.status === 'CONFIRMED';
                                const { instructor, startsAt } = booking.availability;

                                return (
                                    <article
                                        key={booking.id}
                                        className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:p-6"
                                    >
                                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                                            {/* Instructor Info */}
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl font-extrabold text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                                                    {instructor.name.charAt(0).toUpperCase()}
                                                </div>

                                                <div>
                                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                                        Fahrlehrer
                                                    </p>
                                                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                                                        {instructor.name}
                                                    </h3>
                                                </div>
                                            </div>

                                            {/* Date */}
                                            <div className="sm:ml-auto sm:mr-6">
                                                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                                    <Clock3 size={14} />
                                                    Fahrstunde
                                                </p>

                                                <p className="mt-2 text-sm font-semibold text-slate-700">
                                                    {formatDate(startsAt)}
                                                </p>
                                            </div>

                                            {/* Status */}
                                            <div className="flex items-center sm:justify-end">
                                                <span
                                                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${isConfirmed
                                                            ? 'bg-emerald-50 text-emerald-700'
                                                            : 'bg-slate-100 text-slate-500'
                                                        }`}
                                                >
                                                    {isConfirmed ? (
                                                        <CheckCircle2 size={15} />
                                                    ) : (
                                                        <XCircle size={15} />
                                                    )}

                                                    {isConfirmed ? 'Bestätigt' : 'Storniert'}
                                                </span>
                                            </div>

                                            {/* Cancel */}
                                            {isConfirmed && (
                                                <CancelButton bookingId={booking.id} />
                                            )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
