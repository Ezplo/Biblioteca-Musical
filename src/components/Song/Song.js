import React from 'react';
import './styles.css';

function Song({ number, title, artist, album, duration, coverClass, coverTitle, symbol, onAdd, isAdded, showAddButton = true }) {
  return (
    <div className="song-row">
      <span className="song-number">{number}</span>
      <div className="song-cover"><div className={`cover-art ${coverClass}`}><span className="cover-symbol">{symbol}</span><span className="cover-title">{coverTitle}</span></div></div>
      <div className="song-info"><h3>{title}</h3><p>{artist}</p></div>
      <span className="song-album">{album}</span>
      <span className="song-duration">{duration}</span>
      {showAddButton ? (
        <button className={`song-add-button ${isAdded ? 'is-added' : ''}`} onClick={onAdd} disabled={isAdded}>
          {isAdded ? '✓' : '+'}
          <span>{isAdded ? 'Agregada' : 'Agregar a mi biblioteca'}</span>
        </button>
      ) : <span className="song-play">♫</span>}
    </div>
  );
}

export default Song;
