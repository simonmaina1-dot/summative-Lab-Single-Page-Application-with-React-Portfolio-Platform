import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import AddProjectForm from '../AddProjectForm/AddProjectForm';

describe('AddProjectForm Component', () => {
  let mockOnAddProject;

  beforeEach(() => {
    mockOnAddProject = vi.fn();
  });

  it('renders form with all input fields', () => {
    render(<AddProjectForm onAddProject={mockOnAddProject} />);
    
    const titleInput = screen.getByLabelText(/project title/i);
    expect(titleInput).not.toBeNull();
    
    const categorySelect = screen.getByLabelText(/category/i);
    expect(categorySelect).not.toBeNull();
    
    const yearInput = screen.getByLabelText(/year/i);
    expect(yearInput).not.toBeNull();
    
    const clientInput = screen.getByLabelText(/client/i);
    expect(clientInput).not.toBeNull();
    
    const imageInput = screen.getByLabelText(/image url/i);
    expect(imageInput).not.toBeNull();
    
    const descInput = screen.getByLabelText(/description/i);
    expect(descInput).not.toBeNull();
  });

  it('renders submit button', () => {
    render(<AddProjectForm onAddProject={mockOnAddProject} />);
    
    const submitButton = screen.getByRole('button', { name: /add project/i });
    expect(submitButton).not.toBeNull();
  });

  it('shows validation error when title is empty', () => {
    render(<AddProjectForm onAddProject={mockOnAddProject} />);
    
    const submitButton = screen.getByRole('button', { name: /add project/i });
    fireEvent.click(submitButton);
    
    const errorMsg = screen.getByText(/title is required/i);
    expect(errorMsg).not.toBeNull();
  });

  it('shows validation error when description is too short', () => {
    render(<AddProjectForm onAddProject={mockOnAddProject} />);
    
    // Fill in required fields
    fireEvent.change(screen.getByLabelText(/project title/i), { target: { value: 'Test Project' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Short' } });
    
    const submitButton = screen.getByRole('button', { name: /add project/i });
    fireEvent.click(submitButton);
    
    const errorMsg = screen.getByText(/description must be at least 20 characters/i);
    expect(errorMsg).not.toBeNull();
  });

  it('shows validation error when image URL is empty', () => {
    render(<AddProjectForm onAddProject={mockOnAddProject} />);
    
    // Fill in all required fields except image
    fireEvent.change(screen.getByLabelText(/project title/i), { target: { value: 'Test Project' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'This is a longer description for testing' } });
    fireEvent.change(screen.getByLabelText(/client/i), { target: { value: 'Test Client' } });
    
    const submitButton = screen.getByRole('button', { name: /add project/i });
    fireEvent.click(submitButton);
    
    // Check that error message appears
    const errorMessages = screen.queryAllByText(/image url is required/i);
    expect(errorMessages.length).toBeGreaterThan(0);
  });

  it('calls onAddProject with valid form data', async () => {
    render(<AddProjectForm onAddProject={mockOnAddProject} />);
    
    await act(async () => {
      fireEvent.change(screen.getByLabelText(/project title/i), { target: { value: 'New Project' } });
      fireEvent.change(screen.getByLabelText(/category/i), { target: { value: 'Web Design' } });
      fireEvent.change(screen.getByLabelText(/year/i), { target: { value: '2024' } });
      fireEvent.change(screen.getByLabelText(/client/i), { target: { value: 'New Client' } });
      fireEvent.change(screen.getByLabelText(/image url/i), { target: { value: 'https://example.com/image.jpg' } });
      fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'This is a detailed description for the new project' } });
      
      const submitButton = screen.getByRole('button', { name: /add project/i });
      fireEvent.click(submitButton);
    });
    
    // Wait for async operation
    await new Promise(resolve => setTimeout(resolve, 600));
    
    expect(mockOnAddProject).toHaveBeenCalledTimes(1);
    const addedProject = mockOnAddProject.mock.calls[0][0];
    expect(addedProject.title).toBe('New Project');
    expect(addedProject.category).toBe('Web Design');
    expect(addedProject.client).toBe('New Client');
  });

  it('clears form after successful submission', async () => {
    render(<AddProjectForm onAddProject={mockOnAddProject} />);
    
    await act(async () => {
      fireEvent.change(screen.getByLabelText(/project title/i), { target: { value: 'Test Project' } });
      fireEvent.change(screen.getByLabelText(/category/i), { target: { value: 'Web Design' } });
      fireEvent.change(screen.getByLabelText(/year/i), { target: { value: '2024' } });
      fireEvent.change(screen.getByLabelText(/client/i), { target: { value: 'Test Client' } });
      fireEvent.change(screen.getByLabelText(/image url/i), { target: { value: 'https://example.com/image.jpg' } });
      fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'This is a detailed description for testing' } });
      
      const submitButton = screen.getByRole('button', { name: /add project/i });
      fireEvent.click(submitButton);
    });
    
    // Wait for async operation
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const titleInput = screen.getByLabelText(/project title/i);
    expect(titleInput.value).toBe('');
  });
});

