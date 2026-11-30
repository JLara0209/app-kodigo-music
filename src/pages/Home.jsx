
import { useState } from "react";

import { useSongs } from "../context/SongsContext";
import MusicCard from "../components/MusicCard";

function Home() {

    // Obtener las canciones desde nuestro contexto
    const { songs } = useSongs();

    // Estado para guardar lo que escribimos en el buscador
    const [search, setSearch] = useState("");

    // Filtrar las canciones según el texto ingresado
    const filteredSongs = songs.filter((song) => {

        const searchText = search.toLowerCase();

        return (
            song.title.toLowerCase().includes(searchText) ||
            song.artist.toLowerCase().includes(searchText) ||
            song.album.toLowerCase().includes(searchText) ||
            song.genre.toLowerCase().includes(searchText)
        );

    });

    return (
        <main className="home-page">

            <header className="page-header">

                <p className="welcome-text">BIENVENIDO A</p>

                <h1>Kodigo Music</h1>

                <p>Tu música, tu espacio, tu momento.</p>

            </header>

            {/* BUSCADOR */}

            <section className="search-section">

                <input
                    type="text"
                    placeholder="Buscar canciones, artistas o álbumes..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </section>

            {/* CATÁLOGO MUSICAL */}

            <section className="music-section">

                <h2>
                    {search ? "Resultados de búsqueda" : "Canciones populares"}
                </h2>

                <div className="music-grid">

                    {filteredSongs.length > 0 ? (

                        filteredSongs.map((song) => (
                            <MusicCard key={song.id} song={song} />
                        ))

                    ) : (

                        <p className="no-results">
                            No encontramos canciones con ese nombre.
                        </p>

                    )}

                </div>

            </section>

        </main>
    );
}

export default Home;
