import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Logo } from '@/components/common/Logo';
import { brandingConfig } from '@/config/branding';

describe('SokoLink branding', () => {
  it('keeps the wordmark and tagline in the shared branding configuration', () => {
    expect(brandingConfig).toMatchObject({
      name: 'SokoLink',
      tagline: 'Shop. Sell. Deliver.',
      description: 'Connecting customers, vendors and riders across Kenya.',
      themeColor: '#16A34A',
    });
  });

  it('renders the horizontal wordmark with an accessible name', () => {
    render(<Logo />);

    expect(screen.getByRole('img', { name: 'SokoLink' })).toBeVisible();
  });

  it('gives the compact symbol an accessible name', () => {
    render(<Logo variant="symbol" />);

    expect(
      screen.getByRole('img', { name: 'SokoLink logo' }),
    ).toBeInTheDocument();
  });
});
