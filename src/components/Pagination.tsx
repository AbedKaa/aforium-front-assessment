type Props = {
    page: number;
    hasPrev: boolean;
    hasNext: boolean;
    onPrev: () => void;
    onNext: () => void;
};

export default function Pagination({
    page,
    hasPrev,
    hasNext,
    onPrev,
    onNext,
}: Props) {
    return (
        <div className="mt-6 flex items-center justify-between gap-3">
            <button
                onClick={onPrev}
                disabled={!hasPrev}
                className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
                Previous
            </button>

            <div className="text-sm text-gray-700">
                Page <span className="font-semibold">{page}</span>
            </div>

            <button
                onClick={onNext}
                disabled={!hasNext}
                className="rounded-lg border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
                Next
            </button>
        </div>
    );
}