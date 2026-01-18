import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-tagline">Welcome to Our Studio</span>
        <h2 className="hero-title">
          We Create <span className="highlight">Digital Experiences</span> That Inspire
        </h2>
        <p className="hero-description">
          A passionate team of designers and developers crafting innovative solutions 
          for forward-thinking brands. Let's bring your vision to life.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View Our Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat">
          <span className="stat-number">150+</span>
          <span className="stat-label">Projects Completed</span>
        </div>
        <div className="stat">
          <span className="stat-number">50+</span>
          <span className="stat-label">Happy Clients</span>
        </div>
        <div className="stat">
          <span className="stat-number">10+</span>
          <span className="stat-label">Years Experience</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;

