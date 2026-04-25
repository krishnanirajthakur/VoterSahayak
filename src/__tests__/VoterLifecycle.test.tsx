import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import VoterLifecycle from '../components/VoterLifecycle';

// Mock the hook to avoid DOM manipulation errors in test if necessary
vi.mock('../hooks/useVoterA11y', () => ({
  useVoterA11y: () => ({
    announce: vi.fn(),
    setFocus: vi.fn(),
  }),
}));

describe('VoterLifecycle Component', () => {
  it('renders initial registration step', () => {
    render(<VoterLifecycle />);
    expect(screen.getByText(/Step 1: Registration/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/EPIC Number/i)).toBeInTheDocument();
  });

  it('proceeds to next step when button is clicked', () => {
    render(<VoterLifecycle />);
    const nextButton = screen.getByRole('button', { name: /Proceed to Polling Station Information/i });
    fireEvent.click(nextButton);
    expect(screen.getByText(/Step 2: Polling Station Info/i)).toBeInTheDocument();
  });
});
