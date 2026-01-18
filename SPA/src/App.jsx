import { useState, useMemo } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import SearchBar from './components/SearchBar/SearchBar';
import ProjectList from './components/ProjectList/ProjectList';
import AddProjectForm from './components/AddProjectForm/AddProjectForm';
import Footer from './components/Footer/Footer';
import { sampleProjects } from './data/sampleProjects';
import './App.css';

function App() {
  const [projects, setProjects] = useState(sampleProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Get unique categories from projects
  const categories = useMemo(() => {
    const cats = new Set(projects.map(p => p.category));
    return Array.from(cats).sort();
  }, [projects]);

  // Filter projects based on search and category
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === 'All' || 
        project.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [projects, searchTerm, selectedCategory]);

  // Add new project
  const handleAddProject = (newProject) => {
    setProjects(prev => [newProject, ...prev]);
  };

  // Delete project
  const handleDeleteProject = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(prev => prev.filter(p => p.id !== projectId));
    }
  };

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        
        <section className="projects-section">
          <div className="section-header">
            <h2 className="section-title">Our Portfolio</h2>
            <p className="section-subtitle">
              Explore our latest work and creative projects
            </p>
          </div>
          
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          <ProjectList 
            projects={filteredProjects}
            onDeleteProject={handleDeleteProject}
          />
        </section>
        
        <AddProjectForm onAddProject={handleAddProject} />
      </main>
      <Footer />
    </div>
  );
}

export default App;

