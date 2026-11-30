
import { createContext, useContext, useState } from "react";
import initialSongs from "../data/songs";

const SongsContext = createContext();

export function SongsProvider({ children }) {

    // Recuperar canciones guardadas o utilizar las iniciales
    const [songs, setSongs] = useState(() => {
        const savedSongs = localStorage.getItem("kodigomusic-songs");

        return savedSongs
            ? JSON.parse(savedSongs)
            : initialSongs;
    });

    // Agregar una nueva canción
    function addSong(newSong) {

        const songWithId = {
            ...newSong,
            id: Date.now(),
        };

        const updatedSongs = [...songs, songWithId];

        setSongs(updatedSongs);

        localStorage.setItem(
            "kodigomusic-songs",
            JSON.stringify(updatedSongs)
        );
    }

    // Eliminar una canción
    function deleteSong(songId) {

        const updatedSongs = songs.filter(
            (song) => song.id !== songId
        );

        setSongs(updatedSongs);

        localStorage.setItem(
            "kodigomusic-songs",
            JSON.stringify(updatedSongs)
        );
    }

    return (
        <SongsContext.Provider
            value={{
                songs,
                addSong,
                deleteSong
            }}
        >
            {children}
        </SongsContext.Provider>
    );
}

// Hook personalizado para utilizar las canciones
export function useSongs() {
    return useContext(SongsContext);
}
