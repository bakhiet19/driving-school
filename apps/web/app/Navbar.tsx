
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMe } from '../hooks/useMe';
import { useLogout } from '../hooks/useLogout';

const links = [
    { href: '/instructors', label: 'Fahrlehrer' },
    { href: '/bookings', label: 'Meine Buchungen' },
];

export default function Navbar() {
    const router = useRouter();
    const { data: user, isPending } = useMe();
    const logout = useLogout();

    function handleLogout() {
        logout.mutate(undefined, {
            onSuccess: () => {
                router.push('/login');
                router.refresh();
            },
        });
    }

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link href="/" className="group flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-extrabold text-white shadow-lg shadow-blue-600/20 transition duration-200 group-hover:bg-blue-700">
                        F
                    </div>

                    <div>
                        <p className="text-lg font-extrabold tracking-tight text-slate-900">
                            Fahrschule
                        </p>
                        <p className="text-xs font-medium text-slate-500">
                            Dein Weg zum Führerschein
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <div className="flex items-center gap-4 sm:gap-8">

                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="hidden text-sm font-semibold text-slate-600 transition-colors duration-200 hover:text-blue-600 sm:block"
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Authentication */}
                    {isPending ? (
                        <div className="h-10 w-24 animate-pulse rounded-xl bg-slate-100" />
                    ) : user ? (
                        <div className="flex items-center gap-3">

                            {/* User Info */}
                            <div className="hidden items-center gap-2 md:flex">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>

                                <div className="hidden lg:block">
                                    <p className="max-w-32 truncate text-sm font-bold text-slate-800">
                                        {user.name}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {user.role === 'ADMIN'
                                            ? 'Administrator'
                                            : user.role === 'INSTRUCTOR'
                                                ? 'Fahrlehrer'
                                                : 'Schüler'}
                                    </p>
                                </div>
                            </div>

                            {/* Logout */}
                            <button
                                onClick={handleLogout}
                                disabled={logout.isPending}
                                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {logout.isPending ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                        Abmelden...
                                    </>
                                ) : (
                                    'Abmelden'
                                )}
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-600/30"
                        >
                            Anmelden
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
}
