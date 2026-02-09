import { Link } from "react-router-dom";
import type { Character } from "../api/types";

type Props = {
    character: Character;
};

export default function CharacterCard({ character }: Props) {
    return (
        <Link
            to={`/character/${character.id}`}
            className="block overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
        >
            <img
                src={character.image}
                alt={character.name}
                className="h-56 w-full object-cover"
                loading="lazy"
            />

            <div className="p-4">
                <h2 className="text-lg font-semibold">{character.name}</h2>

                <div className="mt-2 text-sm text-gray-600">
                    <p>
                        <span className="font-medium text-gray-900">Status:</span>{" "}
                        {character.status}
                    </p>
                    <p>
                        <span className="font-medium text-gray-900">Species:</span>{" "}
                        {character.species}
                    </p>
                </div>
            </div>
        </Link>
    );
}