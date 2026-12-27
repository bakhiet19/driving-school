import { useMutation, useQueryClient } from '@tanstack/react-query';

async function logout() {
    const res = await fetch('http://localhost:4000/auth/logout', {
        method: 'POST',
        credentials: 'include',
    });
    if (!res.ok) throw new Error('Request failed');
}

export function useLogout() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logout,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ['bookings'] });
            queryClient.setQueryData(['me'], null);
        },
    });
}