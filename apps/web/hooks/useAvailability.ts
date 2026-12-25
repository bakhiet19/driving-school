import { useQuery } from "@tanstack/react-query";

type Availability = {
    id: number,
    startsAt: string,
    endsAt: string,
    instructorId: number
}

async function getAvailability(id: string): Promise<Availability[]> {
    // الفترة: من هلق لبعد 60 يوم
    const from = new Date();
    const to = new Date();
    to.setDate(to.getDate() + 60);

    const res = await fetch(
        `http://localhost:4000/instructors/${id}/availability?from=${from.toISOString()}&to=${to.toISOString()}`,
        { credentials: 'include' },
    );

    if (!res.ok) throw new Error('Request failed');
    return res.json();
}

export function useAvailability(id: string) {
    return useQuery({
        queryKey: ['availability', id],
        queryFn: () => getAvailability(id),
    });
}