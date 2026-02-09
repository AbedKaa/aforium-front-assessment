export type ApiInfo = {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
};

export type CharacterLocationRef = {
    name: string;
    url: string;
};

export type Character = {
    id: number;
    name: string;
    status: "Alive" | "Dead" | "unknown";
    species: string;
    type: string;
    gender: "Female" | "Male" | "Genderless" | "unknown";
    origin: CharacterLocationRef;
    location: CharacterLocationRef;
    image: string;
    episode: string[];
    url: string;
    created: string;
};

export type CharactersResponse = {
    info: ApiInfo;
    results: Character[];
};