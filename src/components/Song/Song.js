import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const AddButton = styled.button`
  border: 1px solid ${({ $added, theme }) => $added ? theme.colors.primary : 'rgba(30,215,96,.55)'};
  border-radius: 20px;
  padding: 7px 12px;
  background: ${({ $added, theme }) => $added ? 'rgba(30,215,96,.13)' : 'transparent'};
  color: ${({ $added, theme }) => $added ? theme.colors.primary : '#b7c5bb'};
  font: inherit;
  font-size: 10px;
  cursor: ${({ $added }) => $added ? 'default' : 'pointer'};
  transition: background .18s ease, color .18s ease;
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryDark};
  }
  &:disabled { opacity: 1; }
`;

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
        <AddButton type="button" $added={isAdded} onClick={onAdd} disabled={isAdded} aria-label={isAdded ? `${title} ya está en tu biblioteca` : `Agregar ${title} a mi biblioteca`}>
          {isAdded ? '✓' : '+'}
          <span>{isAdded ? 'Agregada' : 'Agregar a mi biblioteca'}</span>
        </AddButton>
      ) : <span className="song-play">♫</span>}
    </div>
  );
}

export default Song;
