import { useMutation, useQueryClient } from '@tanstack/react-query';

async function cancelBooking(id: number) {
    const res = await fetch(`http://localhost:4000/bookings/${id}/cancel`, {
        method: 'PATCH',
        credentials: 'include',
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
    }

    return res.json();
}

export function useCancelBooking() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: cancelBooking,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
            queryClient.invalidateQueries({ queryKey: ['availability'] });
        },
    });
}