import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Switch, Tabs } from '../data/components';

describe('Switch', () => {
  it('toggles and exposes checked state', () => {
    render(
      <Switch.Root aria-label="Wi-Fi">
        <Switch.Thumb />
      </Switch.Root>,
    );
    const sw = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(sw).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
    expect(sw).toHaveAttribute('data-checked');
  });
});

describe('Tabs', () => {
  it('shows the panel of the selected tab', () => {
    render(
      <Tabs.Root defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">One</Tabs.Tab>
          <Tabs.Tab value="b">Two</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b">Panel B</Tabs.Panel>
      </Tabs.Root>,
    );
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Panel A')).toBeVisible();
    fireEvent.click(screen.getByRole('tab', { name: 'Two' }));
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('public API', () => {
  it('exports every component without undefined entries', async () => {
    const api = await import('../data/components');
    for (const name of [
      'Badge',
      'Breadcrumb',
      'Card',
      'CardHeader',
      'Label',
      'Pagination',
      'Textarea',
      'ToggleGroup',
      'Button',
      'Switch',
      'Tabs',
    ]) {
      expect((api as Record<string, unknown>)[name], name).toBeTruthy();
    }
    for (const [key, value] of Object.entries(api)) {
      expect(value, key).toBeTruthy();
    }
  });
});
