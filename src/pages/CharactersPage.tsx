import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getCharacters } from "../api/Functions";
import CharacterCard from "../components/CharacterCard";
import Pagination from "../components/Pagination";
import { SearchVa } from "../hooks/searchValue";

export default function CharactersPage() {
    const [searchParams, setSearchParams] = useSearchParams();

    const pageFromUrl = Number(searchParams.get("page") || "1");
    const nameFromUrl = searchParams.get("name") || "";

    const [page, setPage] = useState(
        Number.isFinite(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1
    );
    const [search, setSearch] = useState(nameFromUrl);

    const seacrhedValue = SearchVa(search.trim(), 400);

    useEffect(() => {
        setPage(1);
    }, [seacrhedValue]);

    useEffect(() => {
        const nextParams: Record<string, string> = {};

        if (page > 1) nextParams.page = String(page);
        if (seacrhedValue) nextParams.name = seacrhedValue;

        setSearchParams(nextParams, { replace: true });
    }, [page, seacrhedValue, setSearchParams]);

    const queryKey = useMemo(
        () => ["characters", page, seacrhedValue] as const,
        [page, seacrhedValue]
    );

    const { data, isLoading, isError, error, isFetching } = useQuery({
        queryKey,
        queryFn: () =>
            getCharacters({
                page,
                name: seacrhedValue || undefined,
            }),
        staleTime: 60_000,
        retry: false,

        placeholderData: (prev) => prev,
    });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <h1 className="text-2xl font-bold">Characters</h1>
                <p className="mt-4 text-gray-600">Loading...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <h1 className="text-2xl font-bold">Characters</h1>
                <p className="mt-4 text-red-600">
                    Failed to load characters.
                    <br />
                    {error instanceof Error ? error.message : "Unknown error"}
                </p>
            </div>
        );
    }

    if (!data || data.results.length === 0) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Characters</h1>
                </div>

                <div className="mt-6">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name..."
                        className="w-full max-w-md rounded-lg border bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                    />
                </div>

                <p className="mt-6 text-gray-600">
                    No results found{seacrhedValue ? ` for "${seacrhedValue}"` : ""}.
                </p>
            </div>
        );
    }

    const hasPrev = data.info.prev !== null;
    const hasNext = data.info.next !== null;

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="text-2xl font-bold">Characters</h1>

                <div className="flex items-center gap-3">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name..."
                        className="w-full sm:w-72 rounded-lg border bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                    />

                    {isFetching ? (
                        <span className="text-sm text-gray-600">Refreshing…</span>
                    ) : null}
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.results.map((c) => (
                    <CharacterCard key={c.id} character={c} />
                ))}
            </div>

            <Pagination
                page={page}
                hasPrev={hasPrev}
                hasNext={hasNext}
                onPrev={() => setPage((p) => Math.max(1, p - 1))}
                onNext={() => setPage((p) => p + 1)}
            />
        </div>
    );
}