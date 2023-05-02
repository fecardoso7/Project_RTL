import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import renderWithRouter from '../renderWithRouter';
import App from '../App';
import { FavoritePokemon } from '../pages';

describe('Testa o componente FavoritePokemon.js', () => {
  test('Verifica se é mostrada a mensagem', () => {
    renderWithRouter(<FavoritePokemon />);

    const errorTxt = screen.getByText(/no favorite pokémon found/i);
    expect(errorTxt).toBeInTheDocument();
  });

  test('Verifica se os pokemons favoritados são exibidos', () => {
    renderWithRouter(<App />);
    userEvent.click(screen.getByText(/More details/i));
    userEvent.click(screen.getByText(/Pokémon favoritado?/i));
    userEvent.click(screen.getByText(/Favorite/i));

    const pokeName = screen.getByText(/pikachu/i);
    expect(pokeName).toBeInTheDocument();
  });
});
