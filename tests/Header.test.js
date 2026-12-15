import React from 'react';
import { render, screen, within } from '@testing-library/react';
import Header from '../src/components/Header/Header';

describe('Header', () => {
  test('muestra el encabezado y el nombre de la aplicación', () => {
    render(<Header />);

    const header = screen.getByRole('banner');
    expect(within(header).getByRole('heading', { name: 'Mi música' })).toBeInTheDocument();
    expect(within(header).getByText('Tu espacio para escuchar lo que te gusta.')).toBeInTheDocument();
    expect(within(header).getByText('E')).toBeInTheDocument();
  });

  test('no agrega contenido fuera del encabezado', () => {
    const { container } = render(<Header />);
    expect(container.firstElementChild.tagName).toBe('HEADER');
    expect(container.children).toHaveLength(1);
  });
});
