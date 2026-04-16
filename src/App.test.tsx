import { render, screen } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom/vitest'; // Provides toBeInTheDocument

describe('HelloWorld Component', () => {
  it('should render "Hello, World!" correctly', () => {
    render(<App />);

    // Search for the text "Hello, World!"
    const heading = screen.getByText(/hello world/i);

    // Assert it exists in the document
    expect(heading).toBeInTheDocument();
  });
});
