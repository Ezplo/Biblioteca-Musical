import React from 'react';
import './styles.css';

function SearchBar({ value, onChange, onSearch }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form className="music-search" onSubmit={handleSubmit}>
      <label htmlFor="artist-search">Busca por artista</label>
      <div className="music-search-control">
        <span aria-hidden="true">⌕</span>
        <input id="artist-search" type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Ej. Sabino, Bad Bunny, Natalia Lafourcade..." />
        <button type="submit" disabled={!value.trim()}>Buscar</button>
      </div>
      <small>Consulta álbumes en TheAudioDB y canciones en iTunes.</small>
    </form>
  );
}

export default SearchBar;
