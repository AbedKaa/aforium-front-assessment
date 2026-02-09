import { createBrowserRouter } from "react-router-dom";
import CharactersPage from "./pages/CharactersPage";
import CharacterPage from "./pages/CharacterPage";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <CharactersPage />,
    },
    {
        path: "/character/:id",
        element: <CharacterPage />
    },
]);

