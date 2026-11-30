
import { useRef, useEffect, useState } from "react";
import { usePlayer } from "../context/PlayerContext";

function MusicPlayer() {

    const {
        selectedSong,
        isPlaying,
        togglePlay,
        nextSong,
        previousSong,
    } = usePlayer();

    // Referencia al elemento de audio
    const audioRef = useRef(null);

    // Estados del reproductor
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);

    // Cargar una nueva canción
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio) return;

        // Si la canción no tiene audio, detener la anterior
        if (!selectedSong?.audio) {
            audio.pause();
            audio.removeAttribute("src");
            audio.load();

            setCurrentTime(0);
            setDuration(0);

            return;
        }

        audio.src = selectedSong.audio;
        audio.load();

        setCurrentTime(0);
        setDuration(0);

    }, [selectedSong]);

    // Controlar reproducción y pausa
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio) return;

        if (!selectedSong?.audio) {
            audio.pause();
            return;
        }

        if (isPlaying) {
            audio.play().catch((error) => {
                console.error("Error al reproducir:", error);
            });
        } else {
            audio.pause();
        }

    }, [isPlaying, selectedSong]);

    // Controlar volumen y silencio
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio) return;

        audio.volume = isMuted ? 0 : volume;

    }, [volume, isMuted]);

    // Actualizar tiempo de reproducción
    function updateProgress() {
        const audio = audioRef.current;

        if (!audio) return;

        setCurrentTime(audio.currentTime);
    }

    // Obtener duración de la canción
    function loadDuration() {
        const audio = audioRef.current;

        if (!audio) return;

        if (Number.isFinite(audio.duration)) {
            setDuration(audio.duration);
        }
    }

    // Cambiar posición de reproducción
    function changeProgress(event) {
        const newTime = Number(event.target.value);
        const audio = audioRef.current;

        if (!audio) return;

        audio.currentTime = newTime;
        setCurrentTime(newTime);
    }

    // Cambiar volumen
    function changeVolume(event) {
        const newVolume = Number(event.target.value);

        setVolume(newVolume);
        setIsMuted(newVolume === 0);
    }

    // Activar o desactivar silencio
    function toggleMute() {
        if (isMuted || volume === 0) {
            if (volume === 0) {
                setVolume(0.5);
            }

            setIsMuted(false);
        } else {
            setIsMuted(true);
        }
    }

    // Convertir segundos a minutos y segundos
    function formatTime(time) {
        if (!Number.isFinite(time)) return "0:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    }

    // Calcular tiempo restante
    const remainingTime = Math.max(0, duration - currentTime);

    return (
        <div className="music-player">

            <audio
                ref={audioRef}
                onEnded={nextSong}
                onTimeUpdate={updateProgress}
                onLoadedMetadata={loadDuration}
                onDurationChange={loadDuration}
                onError={() => {
                    console.log(
                        "Error al cargar el audio:",
                        audioRef.current?.error
                    );
                }}
            />

            {/* Información de la canción */}
            {selectedSong ? (
                <div className="player-song-info">
                    <img
                        src={selectedSong.cover}
                        alt={selectedSong.title}
                    />

                    <div>
                        <h4>{selectedSong.title}</h4>
                        <p>{selectedSong.artist}</p>
                    </div>
                </div>
            ) : (
                <div className="player-song-info">
                    <div>
                        <h4>Selecciona una canción</h4>
                        <p>Artista desconocido</p>
                    </div>
                </div>
            )}

            {/* Controles y progreso */}
            <div className="player-center">

                <div className="player-controls">

                    <button onClick={previousSong}>
                        ⏮
                    </button>

                    <button
                        onClick={togglePlay}
                        disabled={!selectedSong?.audio}
                        title={
                            selectedSong?.audio
                                ? "Reproducir o pausar"
                                : "Esta canción no tiene audio"
                        }
                    >
                        {isPlaying ? "⏸" : "▶"}
                    </button>

                    <button onClick={nextSong}>
                        ⏭
                    </button>

                </div>

                <div className="progress-container">

                    <span>{formatTime(currentTime)}</span>

                    <input
                        type="range"
                        min="0"
                        max={duration || 0}
                        value={currentTime}
                        onChange={changeProgress}
                        disabled={!duration}
                        className="progress-bar"
                    />

                    <span>-{formatTime(remainingTime)}</span>

                </div>

            </div>

            {/* Control de volumen */}
            <div className="player-volume">

                <button onClick={toggleMute}>
                    {isMuted || volume === 0 ? "🔇" : "🔊"}
                </button>

                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={changeVolume}
                    className="volume-bar"
                />

            </div>

        </div>
    );
}

export default MusicPlayer;
