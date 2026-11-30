
import { useFavorites } from "../context/FavoritesContext";
import { useSongs } from "../context/SongsContext";
import MusicCard from "../components/MusicCard";

function Library() {

    // Obtener canciones y favoritos
    const { songs } = useSongs();
    const { favorites } = useFavorites();

    // Filtrar las canciones que están guardadas como favoritas
    const favoriteSongs = songs.filter((song) =>
        favorites.includes(song.id)
    );

    return (
        <section className="library-page">

            <div className="page-header">

                <p className="welcome-text">TU COLECCIÓN PERSONAL</p>

                <h1>Mi biblioteca</h1>

                <p>Todas tus canciones favoritas en un solo lugar.</p>

            </div>

            <div className="library-title">

                <h2>Mis canciones favoritas</h2>

                <span>
                    {favoriteSongs.length} canciones
                </span>

            </div>

            {favoriteSongs.length > 0 ? (

                <div className="music-grid">

                    {favoriteSongs.map((song) => (
                        <MusicCard
                            key={song.id}
                            song={song}
                        />
                    ))}

                </div>

            ) : (

                <div className="empty-library">

                    <div className="empty-heart">♡</div>

                    <h3>Tu biblioteca está vacía</h3>

                    <p>
                        Todavía no tienes canciones favoritas.
                        Explora nuestro catálogo y agrega las canciones
                        que más te gusten.
                    </p>

                </div>

            )}

        </section>
    );
}

export default Library;
