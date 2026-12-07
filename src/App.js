import React, { useEffect, useState } from 'react';
import Header from './components/Header/Header';
import SearchResults from './components/SearchResults/SearchResults';
import Library from './components/Library/Library';
import './App.css';

const initialSearchResults = [
  { id: 1, title: 'Me Puse Pedo', artist: 'Sabino', album: 'Me Puse Pedo', duration: '3:10', coverClass: 'art-one', coverTitle: 'PEDO', symbol: '✳' },
  { id: 2, title: 'Guapa!', artist: 'Sabino', album: 'Guapa!', duration: '5:14', coverClass: 'art-two', coverTitle: 'GUAPA!', symbol: '✿' },
  { id: 3, title: 'Date Cuenta', artist: 'Sabino', album: 'Date Cuenta', duration: '3:27', coverClass: 'art-three', coverTitle: 'DATE CUENTA', symbol: '☼' },
  { id: 4, title: 'Tú', artist: 'Sabino', album: 'Yin', duration: '3:31', coverClass: 'art-four', coverTitle: 'TÚ', symbol: '✦' },
  { id: 5, title: 'Conmigo Siempre', artist: 'Sabino', album: 'Conmigo Siempre', duration: '3:03', coverClass: 'art-five', coverTitle: 'SIEMPRE', symbol: '♡' },
  { id: 6, title: 'La Magia', artist: 'Sabino', album: 'Yin', duration: '2:49', coverClass: 'art-six', coverTitle: 'MAGIA', symbol: '✧' }
];

const summerSongIds = [2, 4, 5];
const wrappedSongIds = [1, 3, 6];

function App() {
  const [searchResults] = useState(initialSearchResults);
  const [library, setLibrary] = useState([]);
  const [activeView, setActiveView] = useState('sabino');
  const [exploreOpen, setExploreOpen] = useState(false);

  useEffect(() => {
    console.log('La biblioteca se ha actualizado:', library);
  }, [library]);

  const addSongToLibrary = (song) => {
    setLibrary((currentLibrary) => {
      const alreadyAdded = currentLibrary.some((item) => item.id === song.id);
      if (alreadyAdded) return currentLibrary;
      return [...currentLibrary, song];
    });
  };

  const openView = (view) => {
    setActiveView(view);
    if (view !== 'explore') setExploreOpen(false);
  };

  const summerSongs = searchResults.filter((song) => summerSongIds.includes(song.id));
  const wrappedSongs = searchResults.filter((song) => wrappedSongIds.includes(song.id));

  const viewDetails = {
    sabino: { title: 'Sabino', eyebrow: 'PLAYLIST PERSONAL', description: 'Una selección de canciones para disfrutar, cantar y desconectarse un rato.', count: '6 canciones', duration: '21 min aprox.', songs: searchResults, art: 'sabino' },
    summer: { title: 'Verano', eyebrow: 'PLAYLIST PERSONAL', description: 'Canciones para días soleados, viajes y buenos momentos.', count: '3 canciones', duration: '12 min aprox.', songs: summerSongs, art: 'summer' },
    wrapped: { title: 'Wrapped', eyebrow: 'TUS FAVORITAS', description: 'Un resumen de canciones que le dan forma a tu soundtrack.', count: '3 canciones', duration: '9 min aprox.', songs: wrappedSongs, art: 'wrapped' }
  };

  const currentPlaylist = viewDetails[activeView];
  const isPlaylistView = Boolean(currentPlaylist);

  return (
    <div className="app">
      <Header />
      <div className="app-layout">
        <aside className="sidebar">
          <div className="side-panel">
            <nav className="main-nav">
              <button className={`nav-link ${activeView === 'sabino' ? 'active' : ''}`} onClick={() => openView('sabino')}><span className="nav-icon">⌂</span>Inicio</button>
              <button className={`nav-link ${activeView === 'explore' ? 'active' : ''}`} onClick={() => { setExploreOpen((open) => !open); setActiveView('explore'); }} aria-expanded={exploreOpen}><span className="nav-icon">⌕</span>Explorar<span className={`dropdown-arrow ${exploreOpen ? 'open' : ''}`}>⌄</span></button>
              {exploreOpen && (
                <div className="explore-dropdown">
                  <span className="dropdown-heading">CANCIONES PARA EXPLORAR</span>
                  {searchResults.map((song) => (
                    <button className="explore-song" key={song.id} onClick={() => openView('explore')}>
                      <span className={`explore-song-art ${song.coverClass}`}>{song.symbol}</span>
                      <span><strong>{song.title}</strong><small>{song.artist}</small></span>
                    </button>
                  ))}
                </div>
              )}
            </nav>
          </div>
          <div className="side-panel library-panel">
            <div className="library-heading"><span className="library-icon">▤</span><span>Tu biblioteca</span><span className="library-plus">＋</span></div>
            <div className="library-filter">Playlists</div>
            <button className={`side-playlist ${activeView === 'library' ? 'selected' : ''}`} onClick={() => openView('library')}><div className="mini-playlist-art mini-sabino">♫</div><div><strong>Mi biblioteca</strong><span>Biblioteca · {library.length} canciones</span></div></button>
            <button className={`side-playlist ${activeView === 'sabino' ? 'selected' : ''}`} onClick={() => openView('sabino')}><div className="mini-playlist-art mini-favorites">S</div><div><strong>Sabino</strong><span>Playlist · 6 canciones</span></div></button>
            <button className={`side-playlist ${activeView === 'summer' ? 'selected' : ''}`} onClick={() => openView('summer')}><div className="mini-playlist-art mini-mood">☼</div><div><strong>Verano</strong><span>Playlist · 3 canciones</span></div></button>
            <button className={`side-playlist ${activeView === 'wrapped' ? 'selected' : ''}`} onClick={() => openView('wrapped')}><div className="mini-playlist-art mini-wrapped">✦</div><div><strong>Wrapped</strong><span>Playlist · 3 canciones</span></div></button>
            <div className="sidebar-note"><span className="note-dot"></span>Tu música, tu espacio.</div>
          </div>
        </aside>

        <main className="main-area" id="inicio">
          {isPlaylistView && (
            <>
              <section className={`playlist-hero hero-${currentPlaylist.art}`}>
                <div className="hero-cover"><span className="hero-letter">{currentPlaylist.art === 'sabino' ? 'S' : currentPlaylist.art === 'summer' ? '☼' : '✦'}</span><span className="hero-star">✳</span><span className="hero-caption">{currentPlaylist.title.toUpperCase()} / PLAYLIST</span></div>
                <div className="hero-info"><span className="eyebrow">{currentPlaylist.eyebrow}</span><h2>{currentPlaylist.title}</h2><p>{currentPlaylist.description}</p><div className="playlist-meta"><span className="creator-avatar">E</span><strong>Ezplo</strong><span>·</span><span>{currentPlaylist.count}</span><span>·</span><span>{currentPlaylist.duration}</span></div></div>
                <div className="hero-decoration">♫</div>
              </section>
              <section className="playlist-actions"><div className="play-button">▶</div><span className="action-heart">♡</span><span className="action-more">•••</span><span className="list-view-label">BIBLIOTECA MUSICAL</span></section>
              <SearchResults songs={currentPlaylist.songs} onAddSong={addSongToLibrary} library={library} title={currentPlaylist.title === 'Sabino' ? 'Canciones de Sabino' : `Canciones de ${currentPlaylist.title}`} />
            </>
          )}

          {activeView === 'library' && <Library songs={library} />}

          {activeView === 'explore' && (
            <section className="explore-page">
              <div className="section-heading"><div><span className="eyebrow">DESCUBRE MÚSICA</span><h2>Explorar canciones</h2></div><span className="track-count">{String(searchResults.length).padStart(2, '0')} TRACKS</span></div>
              <p className="explore-intro">Encuentra canciones y agrégalas a tu biblioteca personal.</p>
              <SearchResults songs={searchResults} onAddSong={addSongToLibrary} library={library} title="Resultados disponibles" />
            </section>
          )}

          {isPlaylistView && (
            <section className="more-playlists">
              <div className="section-heading"><div><span className="eyebrow">DESCUBRE MÁS</span><h2>Tus playlists</h2></div><span className="track-count">3 PLAYLISTS</span></div>
              <div className="playlist-cards">
                <button className="playlist-card" onClick={() => openView('sabino')}><div className="card-art card-sabino"><span>S</span></div><strong>Sabino</strong><p>Lo mejor del Sab-hop</p></button>
                <button className="playlist-card" onClick={() => openView('summer')}><div className="card-art card-mood"><span>☼</span></div><strong>Verano</strong><p>Para días soleados</p></button>
                <button className="playlist-card" onClick={() => openView('wrapped')}><div className="card-art card-wrapped"><span>✦</span></div><strong>Wrapped</strong><p>Tu soundtrack</p></button>
              </div>
            </section>
          )}
          <footer className="footer"><span className="footer-mark">♫</span><strong>Mi Biblioteca Musical</strong><span>Hecho con React</span></footer>
        </main>
      </div>
    </div>
  );
}

export default App;
