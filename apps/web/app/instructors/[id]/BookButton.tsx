'use client'

import { useBook } from '../../../hooks/useBook'

export default function BookButton({ slotId }: { slotId: number }) {
    const book = useBook()

    return (
        <div className="text-right">
            <button
                onClick={() => book.mutate(slotId)}
                disabled={book.isPending || book.isSuccess}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
                {book.isSuccess ? 'Gebucht' : 'Buchen'}
            </button>
            {book.isError && <p className="mt-1 text-xs text-red-600">{book.error.message}</p>}
        </div>
    )
}