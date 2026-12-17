import React from 'react';
import axios from 'axios';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';
import App from '../src/App';
import { makeTestStore } from './test-utils';

jest.mock('../src/hooks/useFetch', () => ({
  __esModule: true,
  default: () => ({ data: { results: [] }, loading: false, error: null })
}));

jest.mock('axios');

const songResult = {
  resultCount: 1,
  results: [{
    trackId: 7001,
    trackName: 'Luna',
    artistName: 'Feid',
    collectionName: 'Mor, No Le Temas a La Oscuridad',
    trackTimeMillis: 210000,
    artworkUrl100: 'https://example.com/luna.jpg',
    collectionId: 700
  }]
};

beforeEach(() => {
  window.location.hash = '';
  axios.get.mockReset();
  axios.get
    .mockResolvedValueOnce({ data: songResult })
    .mockResolvedValueOnce({ data: { album: [] } });
});

afterEach(() => jest.clearAllMocks());

describe('App - integración', () => {
  test('renderiza Header, buscador y la vista inicial', () => {
    const store = makeTestStore();
    render(<Provider store={store}><App /></Provider>);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: /busca por artista o canción/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Buenas tardes' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /mi biblioteca/i }).length).toBeGreaterThan(0);
  });

  test('permite buscar una canción, agregarla y verla en Mi biblioteca', async () => {
    const store = makeTestStore();
    render(<Provider store={store}><App /></Provider>);

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Feid' } });
    fireEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    await screen.findByRole('heading', { name: 'Luna' });
    expect(screen.getByText('Mor, No Le Temas a La Oscuridad')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /agregar luna a mi biblioteca/i }));
    expect(store.getState().library).toHaveLength(1);

    fireEvent.click(screen.getAllByRole('button', { name: /mi biblioteca/i })[0]);
    expect(await screen.findByRole('heading', { name: 'Mi biblioteca' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Luna' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /eliminar luna de mi biblioteca/i })).toBeInTheDocument();
  });

  test('permite navegar a Explorar desde la navegación principal', () => {
    const store = makeTestStore();
    render(<Provider store={store}><App /></Provider>);
    const navigation = screen.getByRole('navigation');
    const exploreButton = navigation.querySelector('button.nav-link[aria-expanded]');
    expect(exploreButton).not.toBeNull();

    fireEvent.click(exploreButton);
    expect(screen.getByRole('heading', { name: 'Explorar canciones' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/explore');
  });
});

test('la navegación abre Mi biblioteca mediante una ruta propia', () => {
  const store = makeTestStore();
  render(<Provider store={store}><App /></Provider>);
  fireEvent.click(screen.getAllByRole('button', { name: /mi biblioteca/i })[0]);
  expect(screen.getByRole('heading', { name: 'Mi biblioteca' })).toBeInTheDocument();
  expect(window.location.hash).toBe('#/library');
});
