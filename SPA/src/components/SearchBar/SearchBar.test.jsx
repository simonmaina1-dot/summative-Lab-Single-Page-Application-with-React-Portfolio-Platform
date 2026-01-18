import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../SearchBar/SearchBar';

describe('SearchBar Component', () => {
  const mockOnSearchChange = vi.fn();
  const mockOnCategoryChange = vi.fn();
  
  const defaultProps = {
    searchTerm: '',
    onSearchChange: mockOnSearchChange,
    categories: ['Web Design', 'Branding', 'Marketing'],
    selectedCategory: 'All',
    onCategoryChange: mockOnCategoryChange
  };

  it('renders search input field', () => {
    render(<SearchBar {...defaultProps} />);
    
    const searchInput = screen.getByPlaceholderText(/search projects/i);
    expect(searchInput).not.toBeNull();
  });

  it('renders category filter buttons', () => {
    render(<SearchBar {...defaultProps} />);
    
    const allButton = screen.getByText('All');
    expect(allButton).not.toBeNull();
    
    const webDesignButton = screen.getByText('Web Design');
    expect(webDesignButton).not.toBeNull();
  });

  it('calls onSearchChange when typing in search input', () => {
    render(<SearchBar {...defaultProps} />);
    
    const searchInput = screen.getByPlaceholderText(/search projects/i);
    fireEvent.change(searchInput, { target: { value: 'test' } });
    
    expect(mockOnSearchChange).toHaveBeenCalledWith('test');
  });

  it('calls onCategoryChange when clicking category button', () => {
    render(<SearchBar {...defaultProps} />);
    
    const webDesignButton = screen.getByText('Web Design');
    fireEvent.click(webDesignButton);
    
    expect(mockOnCategoryChange).toHaveBeenCalledWith('Web Design');
  });

  it('displays clear button when search term exists', () => {
    render(<SearchBar {...defaultProps} searchTerm="test" />);
    
    const clearButton = screen.getByLabelText(/clear search/i);
    expect(clearButton).not.toBeNull();
  });

  it('highlights selected category button', () => {
    render(<SearchBar {...defaultProps} selectedCategory="Web Design" />);
    
    const webDesignButton = screen.getByText('Web Design');
    expect(webDesignButton.className).toContain('active');
  });
});

