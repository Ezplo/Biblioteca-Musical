import React from 'react';
import { Link, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch';
import './styles.css';

function SongDetail() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`https://theaudiodb.com/api/v1/json/2/album.php?m=${encodeURIComponent(id)}`);
  const album = data?.album?.[0];

  if (loading) return <main className="detail-page"><p className="detail-status">Cargando información del álbum...</p></main>;
  if (error) return <main className="detail-page"><p className="detail-status">No se pudo cargar el álbum. Intenta nuevamente más tarde.</p><Link to="/">Volver al inicio</Link></main>;
  if (!album) return <main className="detail-page"><p className="detail-status">No encontramos este álbum.</p><Link to="/">Volver al inicio</Link></main>;

  const tracks = data?.track || [];
  return (
    <main className="detail-page">
      <Link to="/" className="detail-back">← Volver a Sabino</Link>
      <section className="detail-hero">
        {album.strAlbumThumb && <img src={album.strAlbumThumb} alt={`Portada de ${album.strAlbum}`} />}
        <div><span className="eyebrow">DETALLE DEL ÁLBUM</span><h1>{album.strAlbum}</h1><h2>{album.strArtist}</h2><p>{album.intYearReleased || 'Año no disponible'} · {album.strGenre || 'Género no disponible'}</p></div>
      </section>
      <section className="detail-tracks">
        <div className="section-heading"><div><span className="eyebrow">THEAUDIODB</span><h2>Canciones del álbum</h2></div><span className="track-count">{tracks.length} TRACKS</span></div>
        {tracks.length ? tracks.map((track, index) => (
          <div className="detail-track" key={track.idTrack || `${track.strTrack}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{track.strTrack}</strong><small>{track.strArtist || album.strArtist}</small></div><span>{track.intDuration ? `${Math.floor(Number(track.intDuration) / 60000)}:${String(Math.floor((Number(track.intDuration) % 60000) / 1000)).padStart(2, '0')}` : ''}</span></div>
        )) : <p className="detail-status">La API no proporcionó la lista de canciones de este álbum.</p>}
      </section>
    </main>
  );
}
export default SongDetail;
