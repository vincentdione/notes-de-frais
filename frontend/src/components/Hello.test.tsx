import { render, screen, waitFor } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Hello } from './Hello';
import { helloApi } from '../services/api';

// Mock du module API
jest.mock('../services/api');

const mockHelloApi = helloApi as jest.Mocked<typeof helloApi>;

describe('Hello Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    mockHelloApi.getHello.mockResolvedValue({ message: 'Hello World' });
    render(<Hello />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('should display loading state initially', () => {
    mockHelloApi.getHello.mockResolvedValue({ message: 'Hello World' });
    render(<Hello />);
    expect(screen.getByText(/chargement/i)).toBeInTheDocument();
  });

  it('should display message from API', async () => {
    const mockMessage = 'Hello World';
    mockHelloApi.getHello.mockResolvedValue({ message: mockMessage });

    render(<Hello />);

    await waitFor(() => {
      expect(screen.getByText(mockMessage)).toBeInTheDocument();
    });
  });

  it('should display error message on API failure', async () => {
    mockHelloApi.getHello.mockRejectedValue(new Error('API Error'));

    render(<Hello />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
      expect(screen.getByText(/erreur/i)).toBeInTheDocument();
    });
  });

  it('should have proper heading structure', async () => {
    mockHelloApi.getHello.mockResolvedValue({ message: 'Hello World' });

    render(<Hello />);

    await waitFor(() => {
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent(/monorepo/i);
    });
  });

  it('should have no accessibility violations', async () => {
    mockHelloApi.getHello.mockResolvedValue({ message: 'Hello World' });

    const { container } = render(<Hello />);

    await waitFor(() => {
      expect(screen.getByText('Hello World')).toBeInTheDocument();
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper ARIA attributes', async () => {
    mockHelloApi.getHello.mockResolvedValue({ message: 'Hello World' });

    render(<Hello />);

    await waitFor(() => {
      const main = screen.getByRole('main');
      expect(main).toHaveAttribute('id', 'main-content');
      
      const liveRegion = screen.getByRole('status', { hidden: true });
      expect(liveRegion).toHaveAttribute('aria-live', 'polite');
    });
  });
});
