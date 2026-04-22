import { render, screen } from '@testing-library/react';
import ParallaxCanvas from './ParallaxCanvas';
import { expect, test } from 'vitest';

test('renders ParallaxCanvas with background layer', () => {
  render(<ParallaxCanvas />);
  const background = screen.getByTestId('parallax-background');
  expect(background).toBeInTheDocument();
});
