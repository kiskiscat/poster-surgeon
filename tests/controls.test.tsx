// @vitest-environment jsdom
import { render, fireEvent, screen } from '@testing-library/react';
import { App } from '../src/App';
import { it, expect } from 'vitest';
it('responds to the primary control', async () => {
  render(<App />);
  fireEvent.click(screen.getByText('Darken the ink'));
  expect(screen.getByText(/1 of 3 edits/)).toBeTruthy();
});
