import Link from 'next/link'

const instructors = [
    { id: 1, name: 'Anna Schmidt' },
    { id: 2, name: 'Jonas Weber' },
    { id: 3, name: 'Mira Klein' },
]

export default function InstructorsPage() {
    return (
        <main className="mx-auto max-w-6xl px-6 py-12">
            <h1 className="text-3xl font-bold">Unsere Fahrlehrer</h1>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {instructors.map((instructor) => (
                    <div key={instructor.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold">{instructor.name}</h2>
                        <Link
                            href={`/instructors/${instructor.id}`}
                            className="mt-4 inline-block text-indigo-600 hover:underline"
                        >
                            Termine ansehen
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    )
}