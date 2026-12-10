import { render } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import * as Icons from './Icons';

describe('Icons', () => {
  it.each(Object.entries(Icons))('%s малює svg', (name, Icon) => {
    const { container } = render(createElement(Icon));
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
