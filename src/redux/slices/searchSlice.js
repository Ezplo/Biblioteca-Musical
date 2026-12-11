import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const normalizeTracks = (tracks = [], albums = []) => {
  const seen = new Set();

  return tracks
    .filter((track) => track.trackId && track.trackName && !seen.has(track.trackId) && seen.add(track.trackId))
    .map((track) => {
      const albumName = track.collectionName || 'Sencillo';
      const matchedAlbum = albums.find((album) =>
        (album.strAlbum || '').trim().toLowerCase() === albumName.trim().toLowerCase()
      );

      return {
        id: `itunes-${track.trackId}`,
        title: track.trackName,
        artist: track.artistName || 'Artista desconocido',
        album: albumName,
        duration: track.trackTimeMillis
          ? `${Math.floor(track.trackTimeMillis / 60000)}:${String(Math.floor((track.trackTimeMillis % 60000) / 1000)).padStart(2, '0')}`
          : '--:--',
        coverClass: 'art-one',
        coverTitle: '♫',
        symbol: '♫',
        image: track.artworkUrl100 || track.artworkUrl60 || matchedAlbum?.strAlbumThumb || '',
        trackUrl: track.trackViewUrl || '',
        // iTunes collectionId permite abrir el detalle del álbum sin depender
        // de que TheAudioDB tenga el mismo álbum en su catálogo.
        detailId: track.collectionId || '',
        detailProvider: 'itunes'
      };
    });
};

export const fetchSongs = createAsyncThunk(
  'search/fetchSongs',
  async (searchTerm, { rejectWithValue, signal }) => {
    const term = String(searchTerm || '').trim();
    if (!term) return rejectWithValue('Escribe el nombre de un artista o canción.');

    const songsUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=30&country=mx`;
    const albumUrl = `https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(term)}`;

    try {
      // iTunes proporciona las canciones, sus portadas, duración e IDs de álbum.
      const songsResponse = await fetch(songsUrl, { signal });
      if (!songsResponse.ok) {
        throw new Error('No fue posible consultar iTunes. Inténtalo nuevamente.');
      }
      const songsData = await songsResponse.json();

      // TheAudioDB complementa los álbumes cuando está disponible. Algunos
      // navegadores/redes bloquean esta API por CORS; eso no debe cancelar
      // la búsqueda principal de canciones.
      let albums = [];
      try {
        const albumResponse = await fetch(albumUrl, { signal });
        if (albumResponse.ok) {
          const albumData = await albumResponse.json();
          albums = albumData?.album || [];
        }
      } catch (albumError) {
        if (albumError.name === 'AbortError') throw albumError;
        // La búsqueda de iTunes continúa aunque TheAudioDB no responda.
      }

      const songs = normalizeTracks(songsData?.results || [], albums);
      if (!songs.length) {
        return rejectWithValue(`No encontramos canciones para “${term}”. Prueba con otro artista o canción.`);
      }

      return { results: songs, term, albumSourceAvailable: albums.length > 0 };
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      return rejectWithValue(error.message || 'No pudimos conectar con el servicio de música. Inténtalo nuevamente.');
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    results: [],
    loading: false,
    error: null,
    term: '',
    albumSourceAvailable: false
  },
  reducers: {
    resetResults: (state) => {
      state.results = [];
      state.error = null;
      state.term = '';
      state.loading = false;
      state.albumSourceAvailable = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.term = action.meta.arg;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload.results;
        state.term = action.payload.term;
        state.albumSourceAvailable = action.payload.albumSourceAvailable;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message || 'No se pudo completar la búsqueda.';
        state.results = [];
      });
  }
});

export const { resetResults } = searchSlice.actions;
export default searchSlice.reducer;
