# Creative Agency Portfolio Platform

A modern, responsive portfolio showcase application built with React for a creative agency. This application allows dynamic project management with search/filter capabilities and a user-friendly interface for showcasing work.

![Portfolio Preview](https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80)

## Features

### Core Features
- **Landing Page** - Welcoming hero section with agency statistics
- **Project Portfolio** - Dynamic grid display of projects with hover effects
- **Search & Filter** - Real-time search by title/description and category filtering
- **Add New Projects** - Comprehensive form to add new projects dynamically
- **Delete Projects** - Ability to remove projects from the portfolio
- **Responsive Design** - Mobile-first approach with smooth animations

### Technical Features
- Component-based architecture with React
- Modern CSS with CSS Modules
- State management with useState and useMemo hooks
- Form validation with error handling
- Unit tests with Vitest and React Testing Library
- SEO-friendly with meta tags

## Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite
- **Styling:** CSS Modules
- **Testing:** Vitest + React Testing Library
- **Routing:** React Router (optional)
- **Package Manager:** npm

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SPA
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Running Tests

```bash
# Run tests once
npm run test:run

# Run tests in watch mode
npm run test
```

### Linting

```bash
npm run lint
```

## Project Structure

```
SPA/
├── src/
│   ├── components/
│   │   ├── Header/         # Navigation and logo
│   │   ├── Hero/           # Landing hero section
│   │   ├── SearchBar/      # Search and filter controls
│   │   ├── ProjectCard/    # Individual project display
│   │   ├── ProjectList/    # Project grid container
│   │   ├── AddProjectForm/ # Form for adding projects
│   │   └── Footer/         # Site footer with contact info
│   ├── data/
│   │   └── sampleProjects.js  # Initial project data
│   ├── tests/
│   │   └── setup.js        # Test configuration
│   ├── App.jsx             # Main application component
│   ├── App.css             # App-level styles
│   ├── index.css           # Global styles and CSS variables
│   └── main.jsx            # Application entry point
├── index.html              # HTML template
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
└── README.md               # Project documentation
```

## Components

### Header
Fixed navigation with responsive mobile menu and smooth scroll links.

### Hero
Welcoming section with agency tagline, call-to-action buttons, and statistics display.

### SearchBar
Combined search input and category filter buttons for easy project discovery.

### ProjectCard
Individual project display with image, category badge, client info, and delete option.

### ProjectList
Responsive grid layout for displaying all filtered projects.

### AddProjectForm
Comprehensive form with validation for adding new projects to the portfolio.

### Footer
Contact information, social links, and quick navigation links.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests in watch mode
- `npm run test:run` - Run tests once

## Customization

### Adding New Categories
Edit `src/data/sampleProjects.js` to add initial projects or modify categories in the AddProjectForm component.

### Styling
All components use CSS Modules for scoped styling. Global variables are defined in `src/index.css` for consistent theming.

### Colors
The primary color scheme uses:
- Primary: `#e94560` (Coral red)
- Secondary: `#1a1a2e` (Dark navy)
- Background: `#fafafa` (Off-white)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images with lazy loading
- Code splitting via Vite
- Minimal CSS bundle size
- Accessibility compliant

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Reduced motion support

## Known Limitations

- Image URLs must be publicly accessible
- Data persists only in memory (no backend persistence)
- Form validation is client-side only

## Future Improvements

- Backend integration with database
- Image upload functionality
- Project editing capabilities
- Client-side data persistence with localStorage
- Animation library integration (Framer Motion)
- Dark mode toggle
- Multi-language support

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- Design inspired by modern creative agency aesthetics
- Icons from inline SVG for optimal performance
- Images from Unsplash

