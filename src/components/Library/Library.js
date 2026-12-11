import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Song from '../Song/Song';
import { removeSong } from '../../redux/slices/librarySlice';

function Library() {
  const songs = useSelector((state) => state.library);
  const dispatch = useDispatch();

  return (
    <section className="user-library" id="mi-biblioteca">
      <div className="section-heading">
        <div><span className="eyebrow">TU COLECCIÓN PERSONAL</span><h2>Mi biblioteca</h2></div>
        <span className="track-count">{String(songs.length).padStart(2, '0')} CANCIONES</span>
      </div>
      <div className="songs-list library-songs-list">
        {songs.length === 0 ? (
          <div className="library-empty"><span className="empty-note">♫</span><strong>Tu biblioteca está esperando música</strong><p>Agrega canciones desde los resultados de búsqueda.</p></div>
        ) : songs.map((song, index) => (
          <Song
            key={song.id}
            {...song}
            number={index + 1}
            showAddButton={false}
            onRemove={() => dispatch(removeSong(song.id))}
          />
        ))}
      </div>
    </section>
  );
}

export default Library;
