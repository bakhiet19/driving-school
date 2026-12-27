
import Link from 'next/link';
import {
    ArrowRight,
    CalendarDays,
    CarFront,
    Check,
    Clock3,
    GraduationCap,
    ShieldCheck,
    Sparkles,
    Users,
    UserRoundCheck,
    Zap,
} from 'lucide-react';

const features = [
    {
        number: '01',
        icon: GraduationCap,
        title: 'Individuell lernen',
        description:
            'Unser Unterricht orientiert sich an deinem persönlichen Lerntempo und deinen individuellen Bedürfnissen.',
    },
    {
        number: '02',
        icon: CalendarDays,
        title: 'Einfach online buchen',
        description:
            'Wähle deinen Fahrlehrer und buche deine Fahrstunden bequem und flexibel online.',
    },
    {
        number: '03',
        icon: CarFront,
        title: 'Modern unterwegs',
        description:
            'Lerne das Fahren mit modernen Fahrzeugen und einer professionellen Betreuung.',
    },
];

const steps = [
    {
        number: '01',
        icon: Users,
        title: 'Fahrlehrer auswählen',
        description:
            'Entdecke unsere Fahrlehrer und finde den passenden Ansprechpartner für deine Ausbildung.',
    },
    {
        number: '02',
        icon: CalendarDays,
        title: 'Termin buchen',
        description:
            'Wähle einen verfügbaren Termin, der perfekt in deinen Alltag passt.',
    },
    {
        number: '03',
        icon: CarFront,
        title: 'Losfahren',
        description:
            'Triff deinen Fahrlehrer und starte deine nächste Fahrstunde.',
    },
];

const stats = [
    {
        icon: UserRoundCheck,
        value: 'Persönlich',
        label: 'Individuelle Betreuung',
    },
    {
        icon: Clock3,
        value: 'Flexibel',
        label: 'Termine online buchen',
    },
    {
        icon: ShieldCheck,
        value: 'Zuverlässig',
        label: 'Professionelle Ausbildung',
    },
];

export default function HomePage() {
    return (
        <main className="overflow-hidden bg-white">

            {/* Hero Section */}
            <section className="relative isolate bg-slate-950">
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
                    <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
                </div>

                <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8 lg:py-32">

                    {/* Hero Content */}
                    <div className="relative z-10">
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-300">
                            <Sparkles size={16} />
                            Dein Weg zur Freiheit beginnt hier
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Dein Führerschein.
                            <span className="mt-2 block text-blue-400">
                                Deine Freiheit.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                            Starte deine Fahrausbildung mit erfahrenen Fahrlehrern,
                            flexibler Terminplanung und einer persönlichen Betreuung
                            auf deinem Weg zum Führerschein.
                        </p>

                        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                            <Link
                                href="/instructors"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
                            >
                                Fahrlehrer entdecken
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/register"
                                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                            >
                                Jetzt registrieren
                            </Link>
                        </div>

                        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7">
                            {[
                                'Flexible Terminplanung',
                                'Persönliche Betreuung',
                                'Einfache Online-Buchung',
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2 text-sm text-slate-300"
                                >
                                    <Check size={17} className="text-blue-400" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative mx-auto w-full max-w-xl">
                        <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/20 blur-3xl" />

                        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-800 shadow-2xl">
                            <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-500 via-blue-700 to-slate-900">

                                {/* Decorative road */}
                                <div className="absolute bottom-0 left-0 right-0 h-2/5 -rotate-6 bg-slate-950/60" />
                                <div className="absolute bottom-[18%] left-0 right-0 border-t-4 border-dashed border-white/50" />

                                <div className="relative z-10 text-center">
                                    <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md sm:h-44 sm:w-44">
                                        <CarFront
                                            size={100}
                                            strokeWidth={1.2}
                                            className="text-white sm:h-28 sm:w-28"
                                        />
                                    </div>

                                    <p className="mt-7 text-xl font-extrabold text-white sm:text-2xl">
                                        Bereit für deine erste Fahrt?
                                    </p>

                                    <p className="mt-2 text-sm text-blue-100">
                                        Wir begleiten dich auf deinem Weg.
                                    </p>
                                </div>

                                {/* Floating card */}
                                <div className="absolute bottom-5 left-5 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-xl backdrop-blur">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                                            <CalendarDays size={21} className="text-blue-600" />
                                        </div>

                                        <div>
                                            <p className="text-xs font-medium text-slate-500">
                                                Deine nächste Fahrstunde
                                            </p>
                                            <p className="text-sm font-bold text-slate-900">
                                                Einfach online buchen
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -right-3 -top-5 hidden rounded-2xl border border-white/10 bg-slate-800/90 px-5 py-4 shadow-xl backdrop-blur sm:block">
                            <div className="flex items-center gap-2">
                                <Zap size={17} className="text-blue-400" />
                                <p className="text-sm font-bold text-white">
                                    Dein Ziel wartet.
                                </p>
                            </div>
                            <p className="mt-1 text-xs text-blue-300">
                                Wir bringen dich hin.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 sm:grid-cols-3 sm:p-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className={`flex items-center justify-center gap-4 py-3 ${index !== 0 ? 'sm:border-l sm:border-slate-200' : ''
                                    }`}
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                                    <Icon size={23} className="text-blue-600" />
                                </div>

                                <div>
                                    <p className="text-lg font-extrabold text-slate-900">
                                        {stat.value}
                                    </p>
                                    <p className="mt-1 text-xs font-medium text-slate-500">
                                        {stat.label}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-slate-50 px-4 py-24 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Warum wir?
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Deine Ausbildung.
                            <span className="block text-blue-600">
                                Einfacher und flexibler.
                            </span>
                        </h2>

                        <p className="mt-5 leading-7 text-slate-500">
                            Wir machen deine Fahrausbildung so angenehm und
                            unkompliziert wie möglich.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.number}
                                    className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 transition group-hover:bg-blue-600">
                                            <Icon
                                                size={27}
                                                className="text-blue-600 transition group-hover:text-white"
                                            />
                                        </div>

                                        <span className="text-sm font-bold text-slate-300">
                                            {feature.number}
                                        </span>
                                    </div>

                                    <h3 className="mt-7 text-xl font-bold text-slate-900">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-slate-500">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            So funktioniert's
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            In drei Schritten
                            <span className="text-blue-600"> zum Start.</span>
                        </h2>

                        <p className="mt-5 leading-7 text-slate-500">
                            Dein Weg zur ersten Fahrstunde ist ganz einfach.
                        </p>
                    </div>

                    <div className="relative mt-16 grid gap-10 md:grid-cols-3">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <div key={step.number} className="relative text-center">
                                    <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-600/20">
                                        <Icon size={34} strokeWidth={1.8} />
                                    </div>

                                    <span className="mt-5 block text-xs font-bold tracking-widest text-blue-600">
                                        STEP {step.number}
                                    </span>

                                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                                        {step.title}
                                    </h3>

                                    <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-500">
                                        {step.description}
                                    </p>

                                    {index !== 2 && (
                                        <div className="absolute left-[calc(50%+60px)] top-10 hidden w-[calc(100%-80px)] border-t-2 border-dashed border-blue-200 md:block" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Instructor CTA */}
            <section className="bg-slate-950 px-4 py-24 sm:px-6 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

                    <div>
                        <span className="text-sm font-bold uppercase tracking-widest text-blue-400">
                            Unser Team
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                            Lerne mit erfahrenen
                            <span className="block text-blue-400">
                                Fahrlehrern.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl leading-8 text-slate-300">
                            Jeder lernt anders. Deshalb ist es wichtig, den
                            passenden Fahrlehrer zu finden. Entdecke unser Team
                            und wähle den Fahrlehrer, der zu dir passt.
                        </p>

                        <Link
                            href="/instructors"
                            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
                        >
                            Unser Team kennenlernen
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex aspect-square flex-col justify-end rounded-3xl border border-blue-400/10 bg-gradient-to-br from-blue-500 to-blue-800 p-6">
                            <GraduationCap size={48} className="text-white" />
                            <p className="mt-5 text-lg font-bold text-white">
                                Persönlich
                            </p>
                            <p className="mt-1 text-sm text-blue-100">
                                Individuelle Betreuung
                            </p>
                        </div>

                        <div className="mt-10 flex aspect-square flex-col justify-end rounded-3xl border border-white/5 bg-gradient-to-br from-slate-700 to-slate-900 p-6">
                            <ShieldCheck size={48} className="text-blue-400" />
                            <p className="mt-5 text-lg font-bold text-white">
                                Professionell
                            </p>
                            <p className="mt-1 text-sm text-slate-300">
                                Lernen mit Vertrauen
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-slate-50 px-4 py-24 sm:px-6 lg:px-8">
                <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-16 text-center shadow-2xl shadow-blue-600/20 sm:px-12 sm:py-20">

                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />
                    <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[40px] border-white/10" />

                    <div className="relative z-10">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                            <CarFront size={30} className="text-white" />
                        </div>

                        <p className="mt-5 text-sm font-bold uppercase tracking-widest text-blue-100">
                            Dein nächster Schritt
                        </p>

                        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                            Bereit, deinen Führerschein zu starten?
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl leading-7 text-blue-100">
                            Finde deinen Fahrlehrer und buche deine erste
                            Fahrstunde ganz einfach online.
                        </p>

                        <Link
                            href="/instructors"
                            className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-sm font-bold text-blue-700 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
                        >
                            Jetzt Fahrlehrer finden
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-slate-800 bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">

                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-extrabold text-white">
                            F
                        </div>

                        <span className="text-lg font-extrabold text-white">
                            Fahrschule
                        </span>
                    </Link>

                    <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
                        <Link href="/" className="transition hover:text-white">
                            Startseite
                        </Link>

                        <Link href="/instructors" className="transition hover:text-white">
                            Fahrlehrer
                        </Link>

                        <Link href="/bookings" className="transition hover:text-white">
                            Meine Buchungen
                        </Link>
                    </div>

                    <p className="text-center text-xs text-slate-500">
                        © {new Date().getFullYear()} Fahrschule. Alle Rechte vorbehalten.
                    </p>
                </div>
            </footer>
        </main>
    );
}
