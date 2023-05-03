import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import renderWithRouter from '../renderWithRouter';
import App from '../App';
import pokemonList from '../data';

describe('Verifica o componente <Pokedex.js />', () => {
  test('Verifica o texto Encountered Pokémon', () => {
    renderWithRouter(<App />);

    const verifyText = screen.getByRole('heading', { name: /Encountered Pokémon/i, level: 2 });
    expect(verifyText).toBeInTheDocument();
  });

  test('Verifica o botão pular para o próximo pokemon', () => {
    renderWithRouter(<App />);

    const nextPokemonId = screen.getByTestId('next-pokemon');
    expect(nextPokemonId).toBeInTheDocument();

    const nextPokemonText = screen.getByText('Próximo Pokémon');
    expect(nextPokemonText).toBeInTheDocument();

    pokemonList.map(({ name }) => {
      const pokemonName = name;
      const pokemonNameText = screen.getByText(pokemonName);
      expect(pokemonNameText).toBeInTheDocument();
      return userEvent.click(nextPokemonText);
    });
  });

  test('Verifica se os botões de filtro funcionam', () => {
    renderWithRouter(<App />);

    const pokeTypesBtns = screen.getAllByTestId('pokemon-type-button');
    const pokeTypes = pokeTypesBtns.map(({ innerHTML }) => innerHTML);
    expect(pokeTypes).toEqual(['Electric', 'Fire', 'Bug', 'Poison', 'Psychic', 'Normal', 'Dragon']);
  });

  test('Verifica se é renderizado apenas o pokemon do filtro selecionado', () => {
    renderWithRouter(<App />);

    const fireFilter = screen.getByRole('button', { name: /fire/i });
    const electricFilter = screen.getByRole('button', { name: /electric/i });
    const nextBtn = screen.getByRole('button', { name: /próximo pokémon/i });
    const filterAll = screen.getByRole('button', { name: /all/i });
    expect(filterAll).toBeInTheDocument();
    expect(screen.getAllByTestId('pokemon-name').length === 1);

    userEvent.click(fireFilter);
    expect(screen.getByText(/charmander/i)).toBeInTheDocument();
    expect(filterAll).toBeInTheDocument();
    userEvent.click(nextBtn);
    expect(screen.getByText(/rapidash/i)).toBeInTheDocument();
    expect(filterAll).toBeInTheDocument();
    userEvent.click(nextBtn);
    expect(screen.getByText(/charmander/i)).toBeInTheDocument();
    expect(filterAll).toBeInTheDocument();

    userEvent.click(electricFilter);
    expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
    expect(nextBtn).toBeDisabled();
    expect(filterAll).toBeInTheDocument();
  });

  test('Verifica se todos os pokemons aparecem quando all está selecionado, um por vez', () => {
    renderWithRouter(<App />);

    const filterAll = screen.getByRole('button', { name: /all/i });
    const nextBtn = screen.getByRole('button', { name: /próximo pokémon/i });
    const fireFilter = screen.getByRole('button', { name: /fire/i });
    expect(filterAll).toBeInTheDocument();
    expect(nextBtn).toBeEnabled();

    userEvent.click(filterAll);
    expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
    userEvent.click(nextBtn);
    expect(screen.getByText(/charmander/i)).toBeInTheDocument();
    userEvent.click(nextBtn);
    expect(screen.getByText(/caterpie/i)).toBeInTheDocument();

    userEvent.click(fireFilter);
    expect(screen.getByText(/charmander/i)).toBeInTheDocument();
    userEvent.click(filterAll);
    expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
  });
});
