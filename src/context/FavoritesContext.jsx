
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

// Creamos nuestro contexto
const FavoritesContext = createContext();

// Componente proveedor de favoritos
export function FavoritesProvider({ children }) {

    // Recuperamos los favoritos guardados
    const [favorites, setFavorites] = useState(() => {

        const savedFavorites = localStorage.getItem("kodigo-favorites");

        return savedFavorites
            ? JSON.parse(savedFavorites)
            : [];

    });

    // Guardamos los cambios en localStorage
    useEffect(() => {

        localStorage.setItem(
            "kodigo-favorites",
            JSON.stringify(favorites)
        );

    }, [favorites]);

    // Agregar o quitar una canción de favoritos
    function toggleFavorite(songId) {

        setFavorites((previousFavorites) => {

            if (previousFavorites.includes(songId)) {

                return previousFavorites.filter(
                    (id) => id !== songId
                );

            }

            return [...previousFavorites, songId];

        });

    }

    // Eliminar una canción de favoritos
    function removeFavorite(songId) {

        setFavorites((previousFavorites) =>
            previousFavorites.filter(
                (id) => id !== songId
            )
        );

    }

    // Comprobar si una canción es favorita
    function isFavorite(songId) {
        return favorites.includes(songId);
    }

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                toggleFavorite,
                removeFavorite,
                isFavorite
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}

// Hook personalizado para consumir el contexto
export function useFavorites() {
    return useContext(FavoritesContext);
}
