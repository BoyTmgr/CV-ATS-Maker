import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App smoke test', () => {
  it('renders application title', () => {
    render(<App />);
    expect(screen.getByText(/CV ATS Maker/i)).toBeInTheDocument();
  });
});
