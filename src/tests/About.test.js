import React from 'react';
import { screen } from '@testing-library/react';
import renderWithRouter from '../renderWithRouter';
import { About } from '../pages';

describe('Testa o componente <About />', () => {
  test('Verifica se a página tem um h2 com o texto "About Pokédex"', () => {
    renderWithRouter(<About />);

    const aboutPokedex = screen.getByRole('heading', { name: /about pokédex/i });
    expect(aboutPokedex).toBeInTheDocument();
  });

  test('Verifica se a página possui dois parágrafos com texto sobre a Pokédex', () => {
    renderWithRouter(<About />);

    const paragraphOne = screen.getByText(/This application simulates a Pokédex, a digital encyclopedia containing all Pokémon/i);
    const paragraphTwo = screen.getByText(/One can filter Pokémon by type, and see more details for each one of them/i);

    expect(paragraphOne).toBeInTheDocument();
    expect(paragraphTwo).toBeInTheDocument();
  });

  test('Verifica o src da imagem', () => {
    renderWithRouter(<About />);

    const imgSrc = screen.getByRole('img', { name: /pokédex/i });
    expect(imgSrc).toBeInTheDocument();
    expect(imgSrc).toHaveAttribute('src', 'https://cdn2.bulbagarden.net/upload/thumb/8/86/Gen_I_Pok%C3%A9dex.png/800px-Gen_I_Pok%C3%A9dex.png');
  });
});
