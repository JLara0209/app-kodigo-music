
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import { useSongs } from "./SongsContext";

// Creamos el contexto del reproductor
const PlayerContext = createContext();

export function PlayerProvider({ children }) {

    // Obtener el catálogo actualizado
    const { songs } = useSongs();

    // Canción seleccionada
    const [selectedSong, setSelectedSong] = useState(null);

    // Estado de reproducción
    const [isPlaying, setIsPlaying] = useState(false);

    // Detectar si la canción seleccionada fue eliminada
    useEffect(() => {

        if (
            selectedSong &&
            !songs.some((song) => song.id === selectedSong.id)
        ) {
            setSelectedSong(null);
            setIsPlaying(false);
        }

    }, [songs, selectedSong]);

    // Seleccionar una canción
    function playSong(song) {
        setSelectedSong(song);
        setIsPlaying(Boolean(song.audio));
    }

    // Alternar entre reproducir y pausar
    function togglePlay() {
        if (selectedSong?.audio) {
            setIsPlaying((previousState) => !previousState);
        }
    }

    // Avanzar a la siguiente canción
    function nextSong() {

        if (!selectedSong || songs.length === 0) return;

        const currentIndex = songs.findIndex(
            (song) => song.id === selectedSong.id
        );

        const nextIndex =
            currentIndex === -1
                ? 0
                : (currentIndex + 1) % songs.length;

        const next = songs[nextIndex];

        setSelectedSong(next);
        setIsPlaying(Boolean(next.audio));
    }

    // Regresar a la canción anterior
    function previousSong() {

        if (!selectedSong || songs.length === 0) return;

        const currentIndex = songs.findIndex(
            (song) => song.id === selectedSong.id
        );

        const previousIndex =
            currentIndex === -1
                ? songs.length - 1
                : (currentIndex - 1 + songs.length) % songs.length;

        const previous = songs[previousIndex];

        setSelectedSong(previous);
        setIsPlaying(Boolean(previous.audio));
    }

    return (
        <PlayerContext.Provider
            value={{
                selectedSong,
                isPlaying,
                playSong,
                togglePlay,
                nextSong,
                previousSong
            }}
        >
            {children}
        </PlayerContext.Provider>
    );
}

// Hook personalizado para utilizar el reproductor
export function usePlayer() {
    return useContext(PlayerContext);
}
