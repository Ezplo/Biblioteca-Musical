import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import Library from '../src/components/Library/Library';
import { renderWithProviders } from './test-utils';

const savedSong = {
  id: 'song-1',
  title: 'Aventurero',
  artist: 'Yng Lvcas',
  album: 'Aventurero',
  duration: '3:00',
  coverClass: 'art-one',
  coverTitle: 'AVENTURERO',
  symbol: '♫'
};

describe('Library', () => {
  test('muestra el mensaje cuando la biblioteca está vacía', () => {
    renderWithProviders(<Library />);
    expect(screen.getByRole('heading', { name: 'Mi biblioteca' })).toBeInTheDocument();
    expect(screen.getByText('Tu biblioteca está esperando música')).toBeInTheDocument();
    expect(screen.getByText('Agrega canciones desde los resultados de búsqueda.')).toBeInTheDocument();
  });

  test('renderiza las canciones guardadas', () => {
    renderWithProviders(<Library />, { preloadedState: { library: [savedSong] } });
    expect(screen.getByRole('heading', { name: savedSong.title })).toBeInTheDocument();
    expect(screen.getByText(savedSong.artist)).toBeInTheDocument();
    expect(screen.getAllByText(savedSong.album).length).toBeGreaterThan(0);
    expect(screen.getByText('01 CANCIONES')).toBeInTheDocument();
  });

  test('elimina una canción de la biblioteca mediante Redux', () => {
    const { store } = renderWithProviders(<Library />, { preloadedState: { library: [savedSong] } });
    fireEvent.click(screen.getByRole('button', { name: /eliminar aventurero de mi biblioteca/i }));
    expect(store.getState().library).toEqual([]);
    expect(screen.getByText('Tu biblioteca está esperando música')).toBeInTheDocument();
  });
});
