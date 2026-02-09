import { http } from "./Http";
import type { Character, CharactersResponse } from "./types";

type GetCharactersParams = {
    page: number;
    name?: string;
};

export async function getCharacters(params: GetCharactersParams) {
    const { page, name } = params;

    const response = await http.get<CharactersResponse>("/character", {
        params: {
            page,
            name,
        },
    });

    return response.data;
}

export async function getCharacterById(id: number) {
    const response = await http.get<Character>(`/character/${id}`);
    return response.data;
}