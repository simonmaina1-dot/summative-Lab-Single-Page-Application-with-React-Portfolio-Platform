import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProjectCard from '../ProjectCard/ProjectCard';

describe('ProjectCard Component', () => {
  const mockProject = {
    id: 1,
    title: 'Test Project',
    category: 'Web Design',
    description: 'This is a test description for the project card.',
    image: 'https://example.com/image.jpg',
    client: 'Test Client',
    year: '2024'
  };

  const mockOnDelete = vi.fn();

  it('renders project title', () => {
    render(<ProjectCard project={mockProject} onDelete={mockOnDelete} />);
    
    const title = screen.getByText('Test Project');
    expect(title).not.toBeNull();
  });

  it('renders project category', () => {
    render(<ProjectCard project={mockProject} onDelete={mockOnDelete} />);
    
    const category = screen.getByText('Web Design');
    expect(category).not.toBeNull();
  });

  it('renders project description', () => {
    render(<ProjectCard project={mockProject} onDelete={mockOnDelete} />);
    
    const description = screen.getByText(/This is a test description/i);
    expect(description).not.toBeNull();
  });

  it('renders client name', () => {
    render(<ProjectCard project={mockProject} onDelete={mockOnDelete} />);
    
    const client = screen.getByText('Test Client');
    expect(client).not.toBeNull();
  });

  it('renders project year', () => {
    render(<ProjectCard project={mockProject} onDelete={mockOnDelete} />);
    
    const year = screen.getByText('2024');
    expect(year).not.toBeNull();
  });

  it('renders project image with alt text', () => {
    render(<ProjectCard project={mockProject} onDelete={mockOnDelete} />);
    
    const image = screen.getByAltText('Test Project');
    expect(image).not.toBeNull();
  });

  it('calls onDelete when delete button is clicked', () => {
    render(<ProjectCard project={mockProject} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete test project/i });
    fireEvent.click(deleteButton);
    
    expect(mockOnDelete).toHaveBeenCalledWith(1);
  });
});

