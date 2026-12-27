import { useQuery } from '@tanstack/react-query';

export type Booking = {
    id: number;
    status: 'CONFIRMED' | 'CANCELED';
    availability: {
        id: number;
        startsAt: string;
        endsAt: string;
        instructor: { id: number; name: string };
    };
};

async function getBookings(): Promise<Booking[]> {
    const res = await fetch('http://localhost:4000/bookings', {
        credentials: 'include',
    });
    if (!res.ok) throw new Error('Request failed');
    return res.json();
}

export function useBookings() {
    return useQuery({ queryKey: ['bookings'], queryFn: getBookings });
}