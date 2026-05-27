import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SizePicker } from '@/components/ProductInfo/SizePicker';
import type { SizeOption } from '@/types';

const sizes: SizeOption[] = [
  { label: 'S', stock: 5 },
  { label: 'M', stock: 1 },
  { label: 'L', stock: 0 },
];

describe('SizePicker', () => {
  it('renders all size options', () => {
    render(<SizePicker sizes={sizes} selected="S" onChange={() => {}} />);
    expect(screen.getByRole('radio', { name: /^S$/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /^M$/i })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /^L$/i })).toBeInTheDocument();
  });

  it('disables sold-out sizes', () => {
    render(<SizePicker sizes={sizes} selected="S" onChange={() => {}} />);
    expect(screen.getByRole('radio', { name: /^L$/i })).toBeDisabled();
  });

  it('calls onChange when available size is clicked', () => {
    const onChange = vi.fn();
    render(<SizePicker sizes={sizes} selected="S" onChange={onChange} />);
    fireEvent.click(screen.getByRole('radio', { name: /^M$/i }));
    expect(onChange).toHaveBeenCalledWith('M');
  });

  it('does not call onChange for sold-out size', () => {
    const onChange = vi.fn();
    render(<SizePicker sizes={sizes} selected="S" onChange={onChange} />);
    fireEvent.click(screen.getByRole('radio', { name: /^L$/i }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('shows low stock hint for selected low-stock size', () => {
    render(<SizePicker sizes={sizes} selected="M" onChange={() => {}} />);
    expect(screen.getByText(/Only 1 left in M/i)).toBeInTheDocument();
  });
});
