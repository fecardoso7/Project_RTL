import React from 'react';
import { screen } from '@testing-library/react';
import renderWithRouter from '../renderWithRouter';
import { NotFound } from '../pages';

describe('Testa o componente <NotFound.js />', () => {
  test('Verifica se a mensagem aparece', () => {
    renderWithRouter(<NotFound />);

    const pageNotFound = screen.getByRole('heading', { name: /page requested not found/i });

    expect(pageNotFound).toBeInTheDocument();
  });

  test('Verifica se a página mostra a imagem correta', () => {
    renderWithRouter(<NotFound />);

    const checkImg = screen.getByRole('img', { name: /pikachu crying because the page requested was not found/i });

    expect(checkImg.src).toBe('https://media.giphy.com/media/kNSeTs31XBZ3G/giphy.gif');
  });
});
