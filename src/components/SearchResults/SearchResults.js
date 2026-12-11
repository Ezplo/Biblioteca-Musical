import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Song from '../Song/Song';
import { addSong } from '../../redux/slices/librarySlice';

function SearchResults({ songs, title = 'Resultados de búsqueda' }) {
  const dispatch = useDispatch();
  const library = useSelector((state) => state.library);
  const searchResults = useSelector((state) => state.search.results);
  const visibleSongs = songs ?? searchResults;

  return (
    <section className="songs-section" id="explorar">
      <div className="section-heading">
        <div><span className="eyebrow">DESCUBRE MÚSICA</span><h2>{title}</h2></div>
        <span className="track-count">{String(visibleSongs.length).padStart(2, '0')} TRACKS</span>
      </div>
      <div className="songs-list">
        <div className="songs-labels"><span>#</span><span></span><span>TÍTULO</span><span className="album-label">ÁLBUM</span><span className="duration-label">◷</span><span></span></div>
        {visibleSongs.map((song, index) => (
          <Song
            key={song.id}
            {...song}
            number={index + 1}
            onAdd={() => dispatch(addSong(song))}
            isAdded={library.some((item) => item.id === song.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default SearchResults;
