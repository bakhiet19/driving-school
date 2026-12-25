import { useQuery } from "@tanstack/react-query";

type Instructor = {
    id: number,
    name: string,
    email: string
}

async function getInstructors(): Promise<Instructor[]> {
    const res = await fetch('http://localhost:4000/instructors', {
        credentials: 'include',
    });
    if (!res.ok) throw new Error('Request failed');
    return res.json();
}

export function useInstructors() {
    return useQuery({
        queryKey: ['instructors'],
        queryFn: getInstructors,
    });
}