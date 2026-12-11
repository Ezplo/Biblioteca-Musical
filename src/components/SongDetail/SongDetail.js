import React from 'react';
import { Link, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch';

function SongDetail() {
  const { id } = useParams();
  // Los resultados de iTunes incluyen collectionId, que identifica el álbum.
  // lookup devuelve primero el álbum y después sus canciones.
  const { data, loading, error } = useFetch(
    `https://itunes.apple.com/lookup?id=${encodeURIComponent(id)}&entity=song&country=mx`
  );

  const album = data?.results?.find((item) => item.wrapperType === 'collection');
  const tracks = data?.results?.filter((item) => item.wrapperType === 'track') || [];

  if (loading) {
    return <main className="detail-page"><p className="detail-status">Cargando información del álbum...</p></main>;
  }

  if (error) {
    return (
      <main className="detail-page">
        <p className="detail-status">No se pudo cargar el detalle del álbum. Comprueba tu conexión e inténtalo nuevamente.</p>
        <Link to="/">Volver al inicio</Link>
      </main>
    );
  }

  if (!album) {
    return (
      <main className="detail-page">
        <p className="detail-status">No encontramos información para este álbum.</p>
        <Link to="/">Volver al inicio</Link>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <Link to="/" className="detail-back">← Volver a Biblioteca Musical</Link>
      <section className="detail-hero">
        {album.artworkUrl100 && (
          <img
            src={album.artworkUrl100.replace('100x100bb', '600x600bb')}
            alt={`Portada de ${album.collectionName}`}
          />
        )}
        <div>
          <span className="eyebrow">DETALLE DEL ÁLBUM</span>
          <h1>{album.collectionName}</h1>
          <h2>{album.artistName}</h2>
          <p>
            {album.releaseDate ? new Date(album.releaseDate).getFullYear() : 'Año no disponible'}
            {' · '}
            {album.primaryGenreName || 'Género no disponible'}
          </p>
          {album.collectionViewUrl && (
            <a href={album.collectionViewUrl} target="_blank" rel="noreferrer">
              Ver álbum en Apple Music
            </a>
          )}
        </div>
      </section>
      <section className="detail-tracks">
        <div className="section-heading">
          <div><span className="eyebrow">ITUNES</span><h2>Canciones del álbum</h2></div>
          <span className="track-count">{tracks.length} TRACKS</span>
        </div>
        {tracks.length ? tracks.map((track, index) => (
          <div className="detail-track" key={track.trackId || `${track.trackName}-${index}`}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div><strong>{track.trackName}</strong><small>{track.artistName}</small></div>
            <span>
              {track.trackTimeMillis
                ? `${Math.floor(track.trackTimeMillis / 60000)}:${String(Math.floor((track.trackTimeMillis % 60000) / 1000)).padStart(2, '0')}`
                : ''}
            </span>
          </div>
        )) : <p className="detail-status">No hay canciones disponibles para este álbum.</p>}
      </section>
    </main>
  );
}

export default SongDetail;
