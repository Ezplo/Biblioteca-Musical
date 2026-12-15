import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import SearchResults from '../src/components/SearchResults/SearchResults';
import { renderWithProviders } from './test-utils';

const songs = [
  { id: 'song-1', title: 'Aventurero', artist: 'Yng Lvcas', album: 'Aventurero', duration: '3:00', coverClass: 'art-one', coverTitle: 'AVENTURERO', symbol: '♫', image: 'https://example.com/aventurero.jpg', detailId: '501' },
  { id: 'song-2', title: 'Me Puse Pedo', artist: 'Sabino', album: 'Me Puse Pedo', duration: '3:10', coverClass: 'art-two', coverTitle: 'PEDO', symbol: '✳' }
];

describe('SearchResults', () => {
  test('muestra la lista de canciones con título, artista y álbum', () => {
    renderWithProviders(<SearchResults songs={songs} title="Resultados de prueba" />);
    expect(screen.getByRole('heading', { name: 'Resultados de prueba' })).toBeInTheDocument();
    songs.forEach((song) => {
      expect(screen.getByRole('heading', { name: song.title })).toBeInTheDocument();
      expect(screen.getByText(song.artist)).toBeInTheDocument();
      expect(screen.getAllByText(song.album).length).toBeGreaterThan(0);
    });
    expect(screen.getByText('02 TRACKS')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Portada de Aventurero' })).toHaveAttribute('src', 'https://example.com/aventurero.jpg');
    expect(screen.getByRole('link', { name: /aventurero yng lvcas/i })).toHaveAttribute('href', '/song/501');
  });

  test('agrega una canción a la biblioteca mediante Redux', () => {
    const { store } = renderWithProviders(<SearchResults songs={songs} />);
    fireEvent.click(screen.getByRole('button', { name: /agregar aventurero a mi biblioteca/i }));
    expect(store.getState().library).toEqual([songs[0]]);
    expect(screen.getByRole('button', { name: /aventurero ya está en tu biblioteca/i })).toBeDisabled();
  });

  test('usa los resultados de Redux cuando no recibe songs por props', () => {
    renderWithProviders(<SearchResults />, {
      preloadedState: {
        search: {
          results: songs,
          loading: false,
          error: null,
          term: 'música',
          albumSourceAvailable: false
        }
      }
    });
    expect(screen.getByRole('heading', { name: 'Aventurero' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Me Puse Pedo' })).toBeInTheDocument();
  });
});
