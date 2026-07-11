// @ts-nocheck

import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders the home page', () => {
  render(<BrowserRouter><App /></BrowserRouter>);
  expect(screen.getByText(/say hi/i)).toBeInTheDocument();
});
