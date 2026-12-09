import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import useFetch from './hooks/useFetch';
import SearchBar from './components/SearchBar/SearchBar';
import SongDetail from './components/SongDetail/SongDetail';
import Header from './components/Header/Header';
import SearchResults from './components/SearchResults/SearchResults';
import Library from './components/Library/Library';
import { ThemeProvider, styled } from 'styled-components';
import theme from './styles/theme';
import GlobalStyle from './styles/GlobalStyle';
import HeaderStyles from './components/Header/styles';
import SongStyles from './components/Song/styles';
import SongDetailStyles from './components/SongDetail/styles';
import LibraryStyles from './components/Library/styles';
import SearchBarStyles from './components/SearchBar/styles';
import SearchResultsStyles from './components/SearchResults/styles';

const AppRoot = styled.div`
  min-height: 100vh;
  color: ${({ theme }) => theme.colors.text};
`;

const initialSearchResults = [
  { id: 1, title: 'Me Puse Pedo', artist: 'Sabino', album: 'Me Puse Pedo', duration: '3:10', coverClass: 'art-one', coverTitle: 'PEDO', symbol: '✳' },
  { id: 2, title: 'Guapa!', artist: 'Sabino', album: 'Guapa!', duration: '5:14', coverClass: 'art-two', coverTitle: 'GUAPA!', symbol: '✿' },
  { id: 3, title: 'Date Cuenta', artist: 'Sabino', album: 'Date Cuenta', duration: '3:27', coverClass: 'art-three', coverTitle: 'DATE CUENTA', symbol: '☼' },
  { id: 4, title: 'Tú', artist: 'Sabino', album: 'Yin', duration: '3:31', coverClass: 'art-four', coverTitle: 'TÚ', symbol: '✦' },
  { id: 5, title: 'Conmigo Siempre', artist: 'Sabino', album: 'Conmigo Siempre', duration: '3:03', coverClass: 'art-five', coverTitle: 'SIEMPRE', symbol: '♡' },
  { id: 6, title: 'La Magia', artist: 'Sabino', album: 'Yin', duration: '2:49', coverClass: 'art-six', coverTitle: 'MAGIA', symbol: '✧' }
];


function normalizeTracks(results = []) {
  const seen = new Set();
  return results
    .filter((track) => track.trackId && track.trackName && !seen.has(track.trackId) && seen.add(track.trackId))
    .map((track) => ({
      id: `itunes-${track.trackId}`,
      title: track.trackName,
      artist: track.artistName,
      album: track.collectionName || 'Sencillo',
      duration: track.trackTimeMillis
        ? `${Math.floor(track.trackTimeMillis / 60000)}:${String(Math.floor((track.trackTimeMillis % 60000) / 1000)).padStart(2, '0')}`
        : '--:--',
      coverClass: 'art-one',
      coverTitle: '♫',
      symbol: '♫',
      image: track.artworkUrl100 || track.artworkUrl60 || '',
      trackUrl: track.trackViewUrl || ''
    }));
}

function combineUniqueSongs(groups, limit = 30) {
  const songs = [];
  const seen = new Set();
  groups.flat().forEach((song) => {
    if (song && !seen.has(song.id)) {
      seen.add(song.id);
      songs.push(song);
    }
  });
  return songs.slice(0, limit);
}

function MainPage() {
  const searchResults = initialSearchResults;
  const [artistInput, setArtistInput] = useState('');
  const [submittedArtist, setSubmittedArtist] = useState('');
  const [apiSongs, setApiSongs] = useState([]);
  const albumSearchUrl = submittedArtist
    ? `https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(submittedArtist)}`
    : null;
  const songSearchUrl = submittedArtist
    ? `https://itunes.apple.com/search?term=${encodeURIComponent(submittedArtist)}&entity=song&limit=30&country=mx`
    : null;
  const albumsRequest = useFetch(albumSearchUrl);
  const songsRequest = useFetch(songSearchUrl);
  // Playlists iniciales alimentadas con resultados reales de iTunes.
  const sabinoPlaylistRequest = useFetch('https://itunes.apple.com/search?term=Sabino&entity=song&limit=30&country=mx');
  const summerBadBunnyRequest = useFetch('https://itunes.apple.com/search?term=Bad%20Bunny&entity=song&limit=20&country=mx');
  const summerDuaLipaRequest = useFetch('https://itunes.apple.com/search?term=Dua%20Lipa&entity=song&limit=20&country=mx');
  const wrappedFeidRequest = useFetch('https://itunes.apple.com/search?term=Feid&entity=song&limit=15&country=mx');
  const wrappedTaylorRequest = useFetch('https://itunes.apple.com/search?term=Taylor%20Swift&entity=song&limit=15&country=mx');
  const wrappedWeekndRequest = useFetch('https://itunes.apple.com/search?term=The%20Weeknd&entity=song&limit=15&country=mx');
  const wrappedKarolGRequest = useFetch('https://itunes.apple.com/search?term=Karol%20G&entity=song&limit=15&country=mx');
  const library = useSelector((state) => state);
  const [activeView, setActiveView] = useState('home');
  const [exploreOpen, setExploreOpen] = useState(false);

  useEffect(() => {
    console.log('La biblioteca se ha actualizado:', library);
  }, [library]);

  useEffect(() => {
    if (!submittedArtist) return;
    if (!albumsRequest.loading && !songsRequest.loading) {
      const albums = albumsRequest.data?.album || [];
      const tracks = songsRequest.data?.results || [];
      const normalized = normalizeTracks(tracks).map((song) => {
        const matchedAlbum = albums.find((album) =>
          (album.strAlbum || '').trim().toLowerCase() === song.album.trim().toLowerCase()
        );
        return {
          ...song,
          detailId: matchedAlbum?.idAlbum || '',
          image: song.image || matchedAlbum?.strAlbumThumb || ''
        };
      });
      setApiSongs(normalized);
    }
  }, [submittedArtist, albumsRequest.data, albumsRequest.loading, songsRequest.data, songsRequest.loading]);

  const searchMusic = () => {
    if (artistInput.trim()) {
      setSubmittedArtist(artistInput.trim());
      setActiveView('explore');
      setExploreOpen(false);
    }
  };

  const openView = (view) => {
    setActiveView(view);
    if (view !== 'explore') setExploreOpen(false);
  };

  const sabinoApiSongs = useMemo(
    () => normalizeTracks(sabinoPlaylistRequest.data?.results || []),
    [sabinoPlaylistRequest.data]
  );
  const summerSongs = useMemo(
    () => combineUniqueSongs([
      normalizeTracks(summerBadBunnyRequest.data?.results || []).slice(0, 5),
      normalizeTracks(summerDuaLipaRequest.data?.results || []).slice(0, 5)
    ], 10),
    [summerBadBunnyRequest.data, summerDuaLipaRequest.data]
  );
  const wrappedSongs = useMemo(
    () => combineUniqueSongs([
      normalizeTracks(wrappedFeidRequest.data?.results || []).slice(0, 3),
      normalizeTracks(wrappedTaylorRequest.data?.results || []).slice(0, 3),
      normalizeTracks(wrappedWeekndRequest.data?.results || []).slice(0, 3),
      normalizeTracks(wrappedKarolGRequest.data?.results || []).slice(0, 3)
    ], 12),
    [wrappedFeidRequest.data, wrappedTaylorRequest.data, wrappedWeekndRequest.data, wrappedKarolGRequest.data]
  );
  const playlistSabinoSongs = sabinoApiSongs.length ? sabinoApiSongs : searchResults;
  const playlistSummerSongs = summerSongs.length ? summerSongs : searchResults.filter((song) => [2, 4, 5].includes(song.id));
  const playlistWrappedSongs = wrappedSongs.length ? wrappedSongs : searchResults.filter((song) => [1, 3, 6].includes(song.id));

  // Explorar muestra canciones reales obtenidas de iTunes desde que se abre la app.
  // Si el usuario realiza una búsqueda, se priorizan esos resultados.
  const exploreApiSongs = useMemo(
    () => combineUniqueSongs([sabinoApiSongs, summerSongs, wrappedSongs], 30),
    [sabinoApiSongs, summerSongs, wrappedSongs]
  );
  const exploreLoading = [
    sabinoPlaylistRequest,
    summerBadBunnyRequest,
    summerDuaLipaRequest,
    wrappedFeidRequest,
    wrappedTaylorRequest,
    wrappedWeekndRequest,
    wrappedKarolGRequest
  ].some((request) => request.loading);
  const exploreHasError = [
    sabinoPlaylistRequest,
    summerBadBunnyRequest,
    summerDuaLipaRequest,
    wrappedFeidRequest,
    wrappedTaylorRequest,
    wrappedWeekndRequest,
    wrappedKarolGRequest
  ].every((request) => request.error);

  const getDurationLabel = (songs) => {
    const totalMs = songs.reduce((sum, song) => {
      const [minutes, seconds] = (song.duration || '0:0').split(':').map(Number);
      return sum + (minutes * 60 + seconds) * 1000;
    }, 0);
    return `${Math.floor(totalMs / 60000)} min aprox.`;
  };
  const viewDetails = {
    sabino: { title: 'Sabino', eyebrow: 'PLAYLIST PERSONAL', description: 'Una selección de canciones de Sabino para disfrutar, cantar y desconectarse un rato.', count: `${playlistSabinoSongs.length} canciones`, duration: getDurationLabel(playlistSabinoSongs), songs: playlistSabinoSongs, art: 'sabino' },
    summer: { title: 'Verano', eyebrow: 'PLAYLIST PERSONAL', description: 'Una mezcla de canciones para días soleados, viajes y buenos momentos.', count: `${playlistSummerSongs.length} canciones`, duration: getDurationLabel(playlistSummerSongs), songs: playlistSummerSongs, art: 'summer' },
    wrapped: { title: 'Wrapped', eyebrow: 'TUS FAVORITAS', description: 'Una mezcla de artistas y estilos para darle variedad a tu soundtrack.', count: `${playlistWrappedSongs.length} canciones`, duration: getDurationLabel(playlistWrappedSongs), songs: playlistWrappedSongs, art: 'wrapped' }
  };

  const currentPlaylist = viewDetails[activeView];
  const isPlaylistView = Boolean(currentPlaylist);

  return (
    <AppRoot className="app">
      <Header />
      <div className="app-layout">
        <aside className="sidebar">
          <div className="side-panel">
            <nav className="main-nav">
              <button className={`nav-link ${activeView === 'home' ? 'active' : ''}`} onClick={() => openView('home')}><span className="nav-icon">⌂</span>Inicio</button>
              <button className={`nav-link ${activeView === 'explore' ? 'active' : ''}`} onClick={() => { setExploreOpen((open) => !open); setActiveView('explore'); }} aria-expanded={exploreOpen}><span className="nav-icon">⌕</span>Explorar<span className={`dropdown-arrow ${exploreOpen ? 'open' : ''}`}>⌄</span></button>
              {exploreOpen && (
                <div className="explore-dropdown">
                  <span className="dropdown-heading">CANCIONES PARA EXPLORAR</span>
                  {playlistSabinoSongs.slice(0, 6).map((song) => (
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
            <button className={`side-playlist ${activeView === 'sabino' ? 'selected' : ''}`} onClick={() => openView('sabino')}><div className="mini-playlist-art mini-favorites">S</div><div><strong>Sabino</strong><span>Playlist · {playlistSabinoSongs.length} canciones</span></div></button>
            <button className={`side-playlist ${activeView === 'summer' ? 'selected' : ''}`} onClick={() => openView('summer')}><div className="mini-playlist-art mini-mood">☼</div><div><strong>Verano</strong><span>Playlist · {playlistSummerSongs.length} canciones</span></div></button>
            <button className={`side-playlist ${activeView === 'wrapped' ? 'selected' : ''}`} onClick={() => openView('wrapped')}><div className="mini-playlist-art mini-wrapped">✦</div><div><strong>Wrapped</strong><span>Playlist · {playlistWrappedSongs.length} canciones</span></div></button>
            <div className="sidebar-note"><span className="note-dot"></span>Tu música, tu espacio.</div>
          </div>
        </aside>

        <main className="main-area" id="inicio">
          <section className="global-search-area" aria-label="Buscar música">
            <SearchBar value={artistInput} onChange={setArtistInput} onSearch={searchMusic} />
            {submittedArtist && (albumsRequest.loading || songsRequest.loading) && (
              <p className="api-status">Buscando canciones y álbumes de {submittedArtist}...</p>
            )}
            {submittedArtist && (albumsRequest.error || songsRequest.error) && (
              <div className="api-error">
                <p>No se pudieron cargar todos los resultados. Comprueba tu conexión e inténtalo de nuevo.</p>
                <button type="button" onClick={() => { albumsRequest.refetch(); songsRequest.refetch(); }}>Reintentar</button>
              </div>
            )}
          </section>
          {isPlaylistView && (
            <>
              <section className={`playlist-hero hero-${currentPlaylist.art}`}>
                <div className="hero-cover"><span className="hero-letter">{currentPlaylist.art === 'sabino' ? 'S' : currentPlaylist.art === 'summer' ? '☼' : '✦'}</span><span className="hero-star">✳</span><span className="hero-caption">{currentPlaylist.title.toUpperCase()} / PLAYLIST</span></div>
                <div className="hero-info"><span className="eyebrow">{currentPlaylist.eyebrow}</span><h2>{currentPlaylist.title}</h2><p>{currentPlaylist.description}</p><div className="playlist-meta"><span className="creator-avatar">E</span><strong>Ezplo</strong><span>·</span><span>{currentPlaylist.count}</span><span>·</span><span>{currentPlaylist.duration}</span></div></div>
                <div className="hero-decoration">♫</div>
              </section>
              <section className="playlist-actions"><div className="play-button">▶</div><span className="action-heart">♡</span><span className="action-more">•••</span><span className="list-view-label">BIBLIOTECA MUSICAL</span></section>
              <SearchResults songs={currentPlaylist.songs} title={currentPlaylist.title === 'Sabino' ? 'Canciones de Sabino' : `Canciones de ${currentPlaylist.title}`} />
            </>
          )}

          {activeView === 'home' && (
            <section className="home-page">
              <div className="home-welcome">
                <span className="eyebrow">TU ESPACIO MUSICAL</span>
                <h1>Buenas tardes</h1>
                <p>¿Qué quieres escuchar hoy?</p>
              </div>
              <div className="home-shortcuts">
                <button className="home-shortcut" onClick={() => openView('library')}><span className="shortcut-art shortcut-library">♫</span><strong>Mi biblioteca</strong></button>
                <button className="home-shortcut" onClick={() => openView('sabino')}><span className="shortcut-art shortcut-sabino">S</span><strong>Sabino</strong></button>
                <button className="home-shortcut" onClick={() => openView('summer')}><span className="shortcut-art shortcut-summer">☼</span><strong>Verano</strong></button>
                <button className="home-shortcut" onClick={() => openView('wrapped')}><span className="shortcut-art shortcut-wrapped">✦</span><strong>Wrapped</strong></button>
              </div>
              <div className="home-section-heading">
                <div><span className="eyebrow">PARA TI</span><h2>Descubre tu música</h2></div>
                <button className="text-link" onClick={() => openView('explore')}>Explorar canciones</button>
              </div>
              <p className="home-description">Busca a tus artistas favoritos, descubre sus canciones y guarda las que más te gusten en tu biblioteca.</p>
              <button className="home-explore-card" onClick={() => openView('explore')}>
                <span className="explore-card-icon">⌕</span>
                <span><strong>Explorar música</strong><small>Encuentra canciones por artista usando el buscador</small></span>
                <span className="explore-card-arrow">→</span>
              </button>
            </section>
          )}

          {activeView === 'library' && <Library />}

          {activeView === 'explore' && (
            <section className="explore-page">
              <div className="section-heading"><div><span className="eyebrow">DESCUBRE MÚSICA</span><h2>Explorar canciones</h2></div><span className="track-count">{String(submittedArtist ? apiSongs.length : exploreApiSongs.length).padStart(2, '0')} TRACKS</span></div>
              <p className="explore-intro">Encuentra canciones y agrégalas a tu biblioteca personal.</p>
              {submittedArtist && (albumsRequest.loading || songsRequest.loading) && <p className="api-status">Buscando canciones de {submittedArtist}...</p>}
              {submittedArtist && !albumsRequest.loading && !songsRequest.loading && apiSongs.length === 0 && <p className="api-status">No encontramos canciones para “{submittedArtist}”. Prueba con otro artista.</p>}
              {!submittedArtist && exploreLoading && <p className="api-status">Cargando recomendaciones musicales desde iTunes...</p>}
              {!submittedArtist && !exploreLoading && exploreHasError && exploreApiSongs.length === 0 && <p className="api-status">No se pudieron cargar las recomendaciones. Comprueba tu conexión e inténtalo de nuevo.</p>}
              <SearchResults songs={submittedArtist ? apiSongs : exploreApiSongs} title={submittedArtist ? `Canciones de ${submittedArtist}` : 'Recomendaciones para explorar'} />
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
    </AppRoot>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <HeaderStyles />
      <SongStyles />
      <SongDetailStyles />
      <LibraryStyles />
      <SearchBarStyles />
      <SearchResultsStyles />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/song/:id" element={<SongDetail />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
