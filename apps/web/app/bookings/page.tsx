
const bookings = [
    { id: 1, instructor: 'Anna Schmidt', startsAt: '2027-01-05T09:00:00Z', status: 'CONFIRMED' },
    { id: 2, instructor: 'Jonas Weber', startsAt: '2027-01-08T13:00:00Z', status: 'CANCELED' },
];

function formatDate(value: string) {
    return new Date(value).toLocaleString('de-DE', {
        timeZone: 'Europe/Berlin',
        dateStyle: 'full',
        timeStyle: 'short',
    });
}

export default function BookingsPage() {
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
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        Mein Bereich
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Meine Buchungen
                    </h1>

                    <p className="mt-3 text-slate-500">
                        Hier findest du alle deine Fahrstunden und deren aktuellen Status.
                    </p>
                </div>

                {/* Statistics */}
                <div className="mb-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Gesamtbuchungen
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-900">
                            {bookings.length}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-emerald-700">
                            Bestätigt
                        </p>
                        <p className="mt-2 text-3xl font-bold text-emerald-600">
                            {confirmedCount}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Storniert
                        </p>
                        <p className="mt-2 text-3xl font-bold text-slate-500">
                            {canceledCount}
                        </p>
                    </div>
                </div>

                {/* Bookings List */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-slate-900">
                            Buchungsübersicht
                        </h2>
                        <span className="text-sm text-slate-500">
                            {bookings.length} Einträge
                        </span>
                    </div>

                    {bookings.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                                🚗
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900">
                                Noch keine Buchungen
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                Deine gebuchten Fahrstunden werden hier angezeigt.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {bookings.map((booking) => {
                                const isConfirmed = booking.status === 'CONFIRMED';

                                return (
                                    <article
                                        key={booking.id}
                                        className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:p-6"
                                    >
                                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                                            {/* Instructor Info */}
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl font-bold text-blue-700">
                                                    {booking.instructor.charAt(0)}
                                                </div>

                                                <div>
                                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                                        Fahrlehrer
                                                    </p>
                                                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                                                        {booking.instructor}
                                                    </h3>
                                                </div>
                                            </div>

                                            {/* Date */}
                                            <div className="sm:ml-auto sm:mr-6">
                                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                                    Fahrstunde
                                                </p>
                                                <p className="mt-1 text-sm font-medium text-slate-700">
                                                    {formatDate(booking.startsAt)}
                                                </p>
                                            </div>

                                            {/* Status */}
                                            <div className="flex items-center sm:justify-end">
                                                <span
                                                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${isConfirmed
                                                            ? 'bg-emerald-50 text-emerald-700'
                                                            : 'bg-slate-100 text-slate-500'
                                                        }`}
                                                >
                                                    <span
                                                        className={`h-2 w-2 rounded-full ${isConfirmed
                                                                ? 'bg-emerald-500'
                                                                : 'bg-slate-400'
                                                            }`}
                                                    />
                                                    {isConfirmed ? 'Bestätigt' : 'Storniert'}
                                                </span>
                                            </div>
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
