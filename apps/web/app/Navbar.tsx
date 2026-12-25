import Link from 'next/link'

const links = [
    { href: '/instructors', label: 'Fahrlehrer' },
    { href: '/bookings', label: 'Meine Buchungen' },
]

export default function Navbar() {
    return (
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold text-indigo-600">Fahrschule</Link>
                <div className="flex items-center gap-6 text-sm font-medium">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} className="hover:text-indigo-600">
                            {link.label}
                        </Link>
                    ))}
                    <Link href="/login" className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
                        Anmelden
                    </Link>
                </div>
            </nav>
        </header>
    )
}