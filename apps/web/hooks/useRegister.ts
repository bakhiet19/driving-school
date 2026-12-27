import { useMutation } from '@tanstack/react-query';

type RegisterData = { name: string; email: string; password: string };

async function register(data: RegisterData) {
    const res = await fetch('http://localhost:4000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }

    return res.json();
}

export function useRegister() {
    return useMutation({ mutationFn: register });
}