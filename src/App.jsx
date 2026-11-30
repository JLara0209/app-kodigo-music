
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Library from "./pages/Library";
import AddSong from "./pages/AddSong";

import Sidebar from "./components/Sidebar";
import MusicPlayer from "./components/MusicPlayer";

import { FavoritesProvider } from "./context/FavoritesContext";
import { PlayerProvider } from "./context/PlayerContext";
import { SongsProvider } from "./context/SongsContext";

import "./App.css";

function App() {
  return (
    <SongsProvider>
      <FavoritesProvider>
        <PlayerProvider>
          <BrowserRouter>

            <div className="app-container">

              <Sidebar />

              <main className="main-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/add-song" element={<AddSong />} />
                </Routes>
              </main>

              <MusicPlayer />

            </div>

          </BrowserRouter>
        </PlayerProvider>
      </FavoritesProvider>
    </SongsProvider>
  );
}

export default App;
