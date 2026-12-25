'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'

const schema = z.object({
    email: z.email('Bitte gib eine gültige E-Mail ein'),
    password: z.string().min(1, 'Bitte gib dein Passwort ein'),
})

type FormData = z.infer<typeof schema>

const inputClass = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2'

export default function LoginForm() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    })

    function onSubmit(data: FormData) {
        console.log(data.email)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
            <div>
                <label htmlFor="email">E-Mail</label>
                <input id="email" type="email" className={inputClass} {...register('email')} />
                {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div>
                <label htmlFor="password">Passwort</label>
                <input id="password" type="password" className={inputClass} {...register('password')} />
                {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
            </div>

            <button type="submit" className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700">
                Anmelden
            </button>

            <p className="mt-4 text-center text-sm">
                Noch kein Konto?{' '}
                <Link href="/register" className="text-indigo-600 hover:underline">
                    Registrieren
                </Link>
            </p>
        </form>
    )
}