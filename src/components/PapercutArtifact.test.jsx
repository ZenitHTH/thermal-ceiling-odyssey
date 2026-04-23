import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PapercutArtifact from './PapercutArtifact';
import React from 'react';

describe('PapercutArtifact', () => {
  it('renders children correctly', () => {
    render(
      <PapercutArtifact>
        <div data-testid="child">Test Child</div>
      </PapercutArtifact>
    );
    expect(screen.getByTestId('child')).toBeDefined();
    expect(screen.getByText('Test Child')).toBeDefined();
  });

  it('applies interactive classes', () => {
    const { container } = render(<PapercutArtifact>Content</PapercutArtifact>);
    const element = container.firstChild;
    expect(element.className).toContain('cursor-grab');
  });
});
