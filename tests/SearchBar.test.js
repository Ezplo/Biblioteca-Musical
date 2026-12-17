import React from 'react';
import axios from 'axios';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import SearchBar from '../src/components/SearchBar/SearchBar';
import { renderWithProviders } from './test-utils';

jest.mock('axios');

const songsResponse = {
  resultCount: 1,
  results: [{
    trackId: 101,
    trackName: 'Aventurero',
    artistName: 'Yng Lvcas',
    collectionName: 'Aventurero',
    trackTimeMillis: 180000,
    artworkUrl100: 'https://example.com/cover.jpg',
    collectionId: 501
  }]
};

beforeEach(() => {
  axios.get.mockReset();
  axios.get
    .mockResolvedValueOnce({ data: songsResponse })
    .mockResolvedValueOnce({ data: { album: [] } });
});

afterEach(() => jest.clearAllMocks());

describe('SearchBar', () => {
  test('renderiza el input y el botón de búsqueda', () => {
    renderWithProviders(<SearchBar />);
    expect(screen.getByRole('searchbox', { name: /busca por artista o canción/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeDisabled();
  });

  test('permite escribir y actualiza el valor del input', () => {
    renderWithProviders(<SearchBar />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: '  Sabino  ' } });
    expect(input).toHaveValue('  Sabino  ');
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeEnabled();
  });

  test('ejecuta la búsqueda al hacer clic y limpia espacios externos del término', async () => {
    const onSearch = jest.fn();
    const { store } = renderWithProviders(<SearchBar onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '  Sabino  ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    expect(onSearch).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(store.getState().search.results).toHaveLength(1));
    expect(store.getState().search.term).toBe('Sabino');
    expect(axios.get).toHaveBeenCalledTimes(2);
  });

  test('ejecuta la búsqueda al presionar Enter', async () => {
    const onSearch = jest.fn();
    const { store } = renderWithProviders(<SearchBar onSearch={onSearch} />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'Yng Lvcas' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', charCode: 13 });
    fireEvent.submit(input.closest('form'));

    expect(onSearch).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(store.getState().search.term).toBe('Yng Lvcas'));
  });

  test('no ejecuta la búsqueda si el campo contiene solo espacios', () => {
    const onSearch = jest.fn();
    renderWithProviders(<SearchBar onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '   ' } });
    expect(screen.getByRole('button', { name: 'Buscar' })).toBeDisabled();
    expect(onSearch).not.toHaveBeenCalled();
  });
});
