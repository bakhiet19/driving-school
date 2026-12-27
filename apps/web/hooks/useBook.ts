import { useMutation, useQueryClient } from '@tanstack/react-query';

async function book(availabilityId: number) {
    const res = await fetch('http://localhost:4000/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ availabilityId }),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }

    return res.json();
}

export function useBook() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: book,
        onSettled: () => queryClient.invalidateQueries({ queryKey: ['availability'] }),
    });
}