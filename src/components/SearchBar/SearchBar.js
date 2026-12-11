import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSongs } from '../../redux/slices/searchSlice';

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.search.loading);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (value.trim() && !loading) {
      dispatch(fetchSongs(value.trim()));
      if (onSearch) onSearch();
    }
  };

  return (
    <form className="music-search" onSubmit={handleSubmit}>
      <label htmlFor="artist-search">Busca por artista o canción</label>
      <div className="music-search-control">
        <span aria-hidden="true">⌕</span>
        <input
          id="artist-search"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Ej. Sabino, Bad Bunny, Natalia Lafourcade..."
        />
        <button type="submit" disabled={!value.trim() || loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
      <small>Busca canciones en iTunes y complementa la información de álbumes con TheAudioDB.</small>
    </form>
  );
}

export default SearchBar;
