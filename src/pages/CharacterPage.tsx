import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCharacterById } from "../api/Functions";

export default function CharacterPage() {
    const params = useParams();
    const idParam = params.id;

    const id = Number(idParam);

    const {
        data: character,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["character", id],
        queryFn: () => getCharacterById(id),
        enabled: Number.isFinite(id) && id > 0,
        staleTime: 60_000,
    });

    if (!Number.isFinite(id) || id <= 0) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <Link to="/" className="text-sm text-blue-600 hover:underline">
                    ← Back to list
                </Link>
                <p className="mt-4 text-red-600">Invalid character id.</p>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <Link to="/" className="text-sm text-blue-600 hover:underline">
                    ← Back to list
                </Link>
                <p className="mt-4 text-gray-600">Loading character...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <Link to="/" className="text-sm text-blue-600 hover:underline">
                    ← Back to list
                </Link>
                <p className="mt-4 text-red-600">
                    Failed to load character.
                    <br />
                    {error instanceof Error ? error.message : "Unknown error"}
                </p>
            </div>
        );
    }

    if (!character) {
        return (
            <div className="min-h-screen bg-gray-100 p-6">
                <Link to="/" className="text-sm text-blue-600 hover:underline">
                    ← Back to list
                </Link>
                <p className="mt-4 text-gray-600">No character found.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <button type="button" className="bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none">
                <Link to="/" className="text-sm text-blue-600 hover:underline">
                    ← Back to list
                </Link>
            </button>


            <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <img
                        src={character.image}
                        alt={character.name}
                        className="h-full w-full object-cover"
                    />

                    <div className="p-6">
                        <h1 className="text-2xl font-bold">{character.name}</h1>

                        <div className="mt-4 space-y-2 text-sm text-gray-700">
                            <p>
                                <span className="font-semibold text-gray-900">Status:</span>{" "}
                                {character.status}
                            </p>
                            <p>
                                <span className="font-semibold text-gray-900">Species:</span>{" "}
                                {character.species}
                            </p>
                            <p>
                                <span className="font-semibold text-gray-900">Gender:</span>{" "}
                                {character.gender}
                            </p>
                            <p>
                                <span className="font-semibold text-gray-900">Origin:</span>{" "}
                                {character.origin.name || "Unknown"}
                            </p>
                            <p>
                                <span className="font-semibold text-gray-900">Location:</span>{" "}
                                {character.location.name || "Unknown"}
                            </p>
                            <p>
                                <span className="font-semibold text-gray-900">
                                    Episode appearances:
                                </span>{" "}
                                {character.episode.length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}