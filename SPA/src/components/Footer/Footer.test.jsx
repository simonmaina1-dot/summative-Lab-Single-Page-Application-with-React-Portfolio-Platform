import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer/Footer';

describe('Footer Component', () => {
  it('renders footer with agency name', () => {
    render(<Footer />);
    
    const logo = screen.getByText(/creative agency/i);
    expect(logo).not.toBeNull();
  });

  it('renders tagline', () => {
    render(<Footer />);
    
    const tagline = screen.getByText(/crafting digital experiences/i);
    expect(tagline).not.toBeNull();
  });

  it('renders quick links section', () => {
    render(<Footer />);
    
    const quickLinks = screen.getByText(/quick links/i);
    expect(quickLinks).not.toBeNull();
  });

  it('renders services section', () => {
    render(<Footer />);
    
    const services = screen.getByText(/services/i);
    expect(services).not.toBeNull();
  });

  it('renders contact section header', () => {
    render(<Footer />);
    
    // Find the h4 element with Contact text (the section header)
    const contactHeaders = screen.getAllByText(/contact/i);
    const contactHeader = contactHeaders.find(el => el.tagName.toLowerCase() === 'h4');
    expect(contactHeader).not.toBeNull();
  });

  it('renders social media links', () => {
    render(<Footer />);
    
    const twitterLink = screen.getByLabelText(/twitter/i);
    expect(twitterLink).not.toBeNull();
    
    const linkedinLink = screen.getByLabelText(/linkedin/i);
    expect(linkedinLink).not.toBeNull();
    
    const instagramLink = screen.getByLabelText(/instagram/i);
    expect(instagramLink).not.toBeNull();
    
    const dribbbleLink = screen.getByLabelText(/dribbble/i);
    expect(dribbbleLink).not.toBeNull();
  });

  it('renders copyright notice', () => {
    const currentYear = new Date().getFullYear();
    
    render(<Footer />);
    
    const copyright = screen.getByText(new RegExp(currentYear.toString()));
    expect(copyright).not.toBeNull();
  });
});

