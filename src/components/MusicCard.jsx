
import { useFavorites } from "../context/FavoritesContext";
import { usePlayer } from "../context/PlayerContext";
import { useSongs } from "../context/SongsContext";

function MusicCard({ song }) {

    const { toggleFavorite, isFavorite, removeFavorite } = useFavorites();

    const { playSong } = usePlayer();

    const { deleteSong } = useSongs();

    const favorite = isFavorite(song.id);

    // Eliminar canción con confirmación
    function handleDelete() {

        const confirmed = window.confirm(
            `¿Estás segura de que deseas eliminar "${song.title}"?`
        );

        if (!confirmed) return;

        deleteSong(song.id);

        removeFavorite(song.id);
    }

    return (
        <div className="music-card">

            <div className="music-card-image">

                <img
                    className="music-card-cover"
                    src={song.cover}
                    alt={song.title}
                />

                <button
                    className="play-card-button"
                    onClick={() => playSong(song)}
                    aria-label={`Reproducir ${song.title}`}
                >
                    ▶
                </button>

                <button
                    className="favorite-button"
                    onClick={() => toggleFavorite(song.id)}
                    aria-label={
                        favorite
                            ? "Quitar de favoritos"
                            : "Agregar a favoritos"
                    }
                >
                    {favorite ? "❤️" : "🤍"}
                </button>

                <button
                    className="delete-card-button"
                    onClick={handleDelete}
                    aria-label={`Eliminar ${song.title}`}
                    title="Eliminar canción"
                >
                    🗑️
                </button>

            </div>

            <div className="music-card-info">

                <h3>{song.title}</h3>

                <p>{song.artist}</p>

                <span>{song.genre}</span>

            </div>

        </div>
    );
}

export default MusicCard;
