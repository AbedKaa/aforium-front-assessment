import { useEffect, useState } from "react";

export function SearchVa<T>(value: T, delayMs: number) {
    const [search, setSearch] = useState(value);

    useEffect(() => {
        const t = setTimeout(() => setSearch(value), delayMs);
        return () => clearTimeout(t);
    }, [value, delayMs]);

    return search;
}