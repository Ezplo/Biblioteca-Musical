import React from 'react';
import { Link } from 'react-router-dom';
import './styles.css';

function Song({ number, title, artist, album, duration, coverClass, coverTitle, symbol, onAdd, isAdded, showAddButton = true, detailId, image }) {
  return (
    <div className="song-row">
      <span className="song-number">{number}</span>
      <div className="song-cover">{image ? (
        <img className="cover-art cover-image" src={image} alt={`Portada de ${album}`} loading="lazy" />
      ) : (
        <div className={`cover-art ${coverClass}`}><span className="cover-symbol">{symbol}</span><span className="cover-title">{coverTitle}</span></div>
      )}</div>
      <div className="song-info">{detailId ? <Link to={`/song/${detailId}`} className="song-detail-link"><h3>{title}</h3><p>{artist}</p></Link> : <><h3>{title}</h3><p>{artist}</p></>}</div>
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
