'use client'

export default function BookButton({ slotId }: { slotId: number }) {
    return (
        <button
            onClick={() => console.log(slotId)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
            Buchen
        </button>
    )
}