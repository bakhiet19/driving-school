
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLogin } from '../../hooks/useLogin';

const schema = z.object({
    email: z.email('Bitte gib eine gültige E-Mail ein'),
    password: z.string().min(1, 'Bitte gib dein Passwort ein'),
});

type FormData = z.infer<typeof schema>;

const inputClass =
    'mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50';

export default function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const router = useRouter();
    const login = useLogin();

    function onSubmit(data: FormData) {
        login.mutate(data, {
            onSuccess: () => router.push('/instructors'),
        });
    }

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">

            {/* Background Decoration */}
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
            <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="relative w-full max-w-md">

                {/* Brand */}
                <div className="mb-8 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white shadow-xl shadow-blue-900/40">
                        D
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight text-white">
                        Willkommen zurück
                    </h1>

                    <p className="mt-3 text-sm text-slate-400">
                        Melde dich an und verwalte deine Fahrstunden.
                    </p>
                </div>

                {/* Login Card */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="rounded-3xl border border-white/10 bg-white p-7 shadow-2xl shadow-black/20 sm:p-9"
                >
                    <div className="mb-7">
                        <h2 className="text-xl font-bold text-slate-900">
                            Anmelden
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Gib deine Zugangsdaten ein.
                        </p>
                    </div>

                    {/* Email */}
                    <div className="mb-5">
                        <label
                            htmlFor="email"
                            className="text-sm font-semibold text-slate-700"
                        >
                            E-Mail-Adresse
                        </label>

                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="name@example.com"
                            className={`${inputClass} ${errors.email
                                    ? 'border-red-300 focus:border-red-500 focus:ring-red-50'
                                    : ''
                                }`}
                            {...register('email')}
                        />

                        {errors.email && (
                            <p className="mt-2 text-xs font-medium text-red-600">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="mb-6">
                        <label
                            htmlFor="password"
                            className="text-sm font-semibold text-slate-700"
                        >
                            Passwort
                        </label>

                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            placeholder="Dein Passwort"
                            className={`${inputClass} ${errors.password
                                    ? 'border-red-300 focus:border-red-500 focus:ring-red-50'
                                    : ''
                                }`}
                            {...register('password')}
                        />

                        {errors.password && (
                            <p className="mt-2 text-xs font-medium text-red-600">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* API Error */}
                    {login.isError && (
                        <div
                            role="alert"
                            className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {login.error.message ||
                                'Anmeldung fehlgeschlagen. Bitte versuche es erneut.'}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={login.isPending}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all duration-200 hover:bg-blue-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {login.isPending ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                Anmeldung läuft...
                            </>
                        ) : (
                            <>
                                Anmelden
                                <span className="text-lg">→</span>
                            </>
                        )}
                    </button>

                    {/* Register Link */}
                    <div className="mt-7 border-t border-slate-100 pt-6 text-center">
                        <p className="text-sm text-slate-500">
                            Noch kein Konto?
                        </p>

                        <Link
                            href="/register"
                            className="mt-2 inline-block text-sm font-bold text-blue-600 transition hover:text-blue-800"
                        >
                            Jetzt registrieren →
                        </Link>
                    </div>
                </form>

                <p className="mt-7 text-center text-xs text-slate-500">
                    © 2026 Driving School. Alle Rechte vorbehalten.
                </p>
            </div>
        </main>
    );
}
