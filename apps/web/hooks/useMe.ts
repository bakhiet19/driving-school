import { useQuery } from '@tanstack/react-query';

async function getMe() {
    const res = await fetch('http://localhost:4000/auth/me', {
        credentials: 'include',
    });

    if (res.status === 401) return null;
    if (!res.ok) throw new Error('Request failed');
    return res.json();
}

export function useMe() {
    return useQuery({ queryKey: ['me'], queryFn: getMe });
}