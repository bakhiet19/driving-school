'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { useRegister } from '../../hooks/useRegister'

const schema = z.object({
    email: z.email('Bitte gib eine gültige E-Mail ein'),
    name: z.string().min(2, 'Mindestens 2 Zeichen'),
    password: z.string()
        .min(8, 'Mindestens 8 Zeichen')
        .max(72, 'Höchstens 72 Zeichen'),
})

type FormData = z.infer<typeof schema>

const inputClass = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2'

export default function RegisterForm() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    })
    const router = useRouter()
    const signUp = useRegister()

    function onSubmit(data: FormData) {
        signUp.mutate(data, {
            onSuccess: () => router.push('/login'),
        })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
            <div>
                <label htmlFor="name">Name</label>
                <input id="name" type="text" className={inputClass} {...register('name')} />
                {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
            </div>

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

            {signUp.isError && <p className="text-sm text-red-600">{signUp.error.message}</p>}

            <button type="submit" disabled={signUp.isPending} className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50">
                Registrieren
            </button>
        </form>
    )
}