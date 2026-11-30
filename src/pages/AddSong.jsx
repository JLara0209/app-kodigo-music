
import { useState } from "react";
import { useSongs } from "../context/SongsContext";

function AddSong() {

    // Obtener la función para agregar canciones
    const { addSong } = useSongs();

    // Datos del formulario
    const [song, setSong] = useState({
        title: "",
        artist: "",
        album: "",
        genre: "",
        cover: "",
    });

    // Mensajes del formulario
    const [message, setMessage] = useState("");

    // Actualizar los campos
    function handleChange(event) {
        const { name, value } = event.target;

        setSong({
            ...song,
            [name]: value,
        });

        setMessage("");
    }

    // Registrar una nueva canción
    function handleSubmit(event) {
        event.preventDefault();

        if (
            !song.title.trim() ||
            !song.artist.trim() ||
            !song.album.trim() ||
            !song.genre ||
            !song.cover.trim()
        ) {
            setMessage("Por favor, completa todos los campos.");
            return;
        }

        // Agregar canción al catálogo
        addSong(song);

        setMessage("¡Canción agregada correctamente!");

        // Limpiar los campos
        setSong({
            title: "",
            artist: "",
            album: "",
            genre: "",
            cover: "",
        });
    }

    return (
        <section className="add-song-page">

            <div className="page-header">
                <p className="welcome-text">TU MÚSICA, TUS REGLAS</p>
                <h1>Agregar canción</h1>
                <p>Incorpora nuevas canciones a tu colección musical.</p>
            </div>

            <form className="song-form" onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="title">Título de la canción</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={song.title}
                        onChange={handleChange}
                        placeholder="Ej. Perfect"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="artist">Artista</label>
                    <input
                        type="text"
                        id="artist"
                        name="artist"
                        value={song.artist}
                        onChange={handleChange}
                        placeholder="Ej. Ed Sheeran"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="album">Álbum</label>
                    <input
                        type="text"
                        id="album"
                        name="album"
                        value={song.album}
                        onChange={handleChange}
                        placeholder="Nombre del álbum"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="genre">Género musical</label>
                    <select
                        id="genre"
                        name="genre"
                        value={song.genre}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Selecciona un género</option>
                        <option value="Pop">Pop</option>
                        <option value="Rock">Rock</option>
                        <option value="Reggaeton">Reggaeton</option>
                        <option value="Electrónica">Electrónica</option>
                        <option value="Romántica">Romántica</option>
                        <option value="Hip Hop">Hip Hop</option>
                        <option value="Otros">Otros</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="cover">URL de la portada</label>
                    <input
                        type="url"
                        id="cover"
                        name="cover"
                        value={song.cover}
                        onChange={handleChange}
                        placeholder="https://ejemplo.com/portada.jpg"
                        required
                    />
                </div>

                <button type="submit" className="submit-song-button">
                    Agregar canción
                </button>

                {message && (
                    <p className="form-message">{message}</p>
                )}

            </form>

        </section>
    );
}

export default AddSong;
