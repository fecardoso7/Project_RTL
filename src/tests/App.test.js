import React from 'react';
import { screen } from '@testing-library/react';
import renderWithRouter from '../renderWithRouter';
import App from '../App';

describe('Testa o componente <App />', () => {
  test('Testa se a aplicação é renderizada', () => {
    renderWithRouter(<App />);
    screen.getByRole('link', {
      name: 'Home',
    });
    screen.getByRole('link', {
      name: 'About',
    });
    screen.getByRole('link', {
      name: 'Favorite Pokémon',
    });
  });
});
