import Link from 'next/link'
import BookButton from './BookButton'

const slots = [
    { id: 1, startsAt: '2027-01-05T09:00:00Z' },
    { id: 2, startsAt: '2027-01-05T13:00:00Z' },
]

function formatDate(value: string) {
    return new Date(value).toLocaleString('de-DE', {
        timeZone: 'Europe/Berlin',
        dateStyle: 'full',
        timeStyle: 'short',
    })
}

export default async function InstructorPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    return (
        <main className="mx-auto max-w-2xl px-6 py-12">
            <Link href="/instructors" className="text-sm text-indigo-600 hover:underline">
                Alle Fahrlehrer
            </Link>
            <h1 className="mt-4 text-3xl font-bold">Fahrlehrer Nr. {id}</h1>
            <p className="mt-2 text-slate-600">Freie Termine</p>

            <ul className="mt-8 space-y-4">
                {slots.map((slot) => (
                    <li
                        key={slot.id}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <span className="font-medium">{formatDate(slot.startsAt)}</span>
                        <BookButton slotId={slot.id} />
                    </li>
                ))}
            </ul>
        </main>
    )
}