import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Pokemon from '../components/Pokemon';
import renderWithRouter from '../renderWithRouter';
import pokemonList from '../data';
import App from '../App';

describe('Verifica o componente <Pokemon.js />', () => {
  it('Testa se é renderizado um card com as informações de determinado Pokémon', () => {
    renderWithRouter(<Pokemon pokemon={ pokemonList[0] } />);

    const nameOf = screen.getByTestId('pokemon-name');
    expect(nameOf).toHaveTextContent('Pikachu');

    const typeOf = screen.getByTestId('pokemon-type');
    expect(typeOf).toHaveTextContent('Electric');

    const weightOf = screen.getByText(/average weight: 6\.0 kg/i);
    expect(weightOf).toBeInTheDocument();

    const imgOf = screen.getByAltText('Pikachu sprite');
    expect(imgOf.src).toContain('https://archives.bulbagarden.net/media/upload/b/b2/Spr_5b_025_m.png');
  });

  it('Verifica se o card indicado no pokedex contém um link de navegação para exibir detalhes do pokemon', async () => {
    const { history } = renderWithRouter(<App />);

    const detailsBtn = screen.getByRole('link', { name: /more details/i });
    expect(detailsBtn).toBeInTheDocument();
    userEvent.click(detailsBtn);

    const { pathname } = history.location;
    expect(pathname).toBe('/pokemon/25');

    const favoriteButton = screen.getByRole('checkbox', { name: /pokémon favoritado\?/i });
    userEvent.click(favoriteButton);
    const favoriteIcon = screen.getByRole('img', { name: /pikachu is marked as favorite/i });
    expect(favoriteIcon).toBeInTheDocument();
    expect(favoriteIcon.alt).toBe('Pikachu is marked as favorite');
    expect(favoriteIcon.src).toBe('http://localhost/star-icon.svg');
  });
});
