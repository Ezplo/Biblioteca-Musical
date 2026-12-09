import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const AddButton = styled.button`
  justify-self: end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${({ $remove }) => $remove ? '104px' : '0'};
  box-sizing: border-box;
  border: 1px solid ${({ $remove, $added, theme }) => $remove ? 'rgba(255, 105, 120, .48)' : $added ? theme.colors.primary : 'rgba(30,215,96,.55)'};
  border-radius: 20px;
  padding: 7px 12px;
  background: ${({ $remove, $added }) => $remove ? 'rgba(255, 105, 120, .07)' : $added ? 'rgba(30,215,96,.13)' : 'transparent'};
  color: ${({ $remove, $added, theme }) => $remove ? '#ff8995' : $added ? theme.colors.primary : '#b7c5bb'};
  font: inherit;
  font-size: 10px;
  line-height: 1.2;
  white-space: nowrap;
  cursor: ${({ $added }) => $added ? 'default' : 'pointer'};
  transition: background .18s ease, color .18s ease, border-color .18s ease;
  &:hover:not(:disabled) {
    background: ${({ $remove, theme }) => $remove ? 'rgba(255, 105, 120, .17)' : theme.colors.primary};
    border-color: ${({ $remove }) => $remove ? 'rgba(255, 105, 120, .8)' : 'transparent'};
    color: ${({ $remove, theme }) => $remove ? '#ffb0b8' : theme.colors.primaryDark};
  }
  &:disabled { opacity: 1; }
`;

function Song({ number, title, artist, album, duration, coverClass, coverTitle, symbol, onAdd, isAdded, showAddButton = true, onRemove, detailId, image }) {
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
      ) : onRemove ? (
        <AddButton type="button" $remove onClick={onRemove} aria-label={`Eliminar ${title} de mi biblioteca`}>Eliminar</AddButton>
      ) : <span className="song-play">♫</span>}
    </div>
  );
}

export default Song;
