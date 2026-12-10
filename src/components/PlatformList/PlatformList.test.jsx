import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PlatformList from './PlatformList';

describe('PlatformList', () => {
  it('показує три платформи', () => {
    render(<PlatformList />);

    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('Windows')).toBeInTheDocument();
    expect(screen.getByText('Linux')).toBeInTheDocument();
    expect(screen.getByText('Mac OS')).toBeInTheDocument();
  });
});
