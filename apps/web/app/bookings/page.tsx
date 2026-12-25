const bookings = [
    { id: 1, instructor: 'Anna Schmidt', startsAt: '2027-01-05T09:00:00Z', status: 'CONFIRMED' },
    { id: 2, instructor: 'Jonas Weber', startsAt: '2027-01-08T13:00:00Z', status: 'CANCELED' },
]

function formatDate(value: string) {
    return new Date(value).toLocaleString('de-DE', {
        timeZone: 'Europe/Berlin',
        dateStyle: 'full',
        timeStyle: 'short',
    })
}

export default function BookingsPage() {
    return (
        <main className="mx-auto max-w-2xl px-6 py-12">
            <h1 className="text-3xl font-bold">Meine Buchungen</h1>

            <ul className="mt-8 space-y-4">
                {bookings.map((booking) => {
                    const isConfirmed = booking.status === 'CONFIRMED'

                    return (
                        <li
                            key={booking.id}
                            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div>
                                <p className="font-semibold">{booking.instructor}</p>
                                <p className="text-sm text-slate-600">{formatDate(booking.startsAt)}</p>
                            </div>
                            <span
                                className={`rounded-full px-3 py-1 text-sm font-medium ${isConfirmed ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                                    }`}
                            >
                                {isConfirmed ? 'Bestätigt' : 'Storniert'}
                            </span>
                        </li>
                    )
                })}
            </ul>
        </main>
    )
}