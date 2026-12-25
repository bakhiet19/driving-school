import Link from 'next/link';
import AvailabilityList from './AvailabilityList';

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

                <AvailabilityList instructorId={id} />
            </div>
        </main>
    );
}