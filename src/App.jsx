import React, { useEffect, useState } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <nav>
        <div className="logo" style={{ fontSize: '1.5rem', fontWeight: '900' }}>
          <span className="gradient-text">NEON</span>LABS
        </div>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`container ${className} animate-in`}>
    {children}
  </section>
);

function App() {
  return (
    <div className="app">
      <Header />
      
      <Section id="hero">
        <div style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h1 style={{ fontSize: '5rem', marginBottom: '1.5rem', lineHeight: '1' }}>
            Innovating the <span className="gradient-text">Future</span> of Web Design
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', marginBottom: '2.5rem' }}>
            Crafting immersive digital experiences through cutting-edge technology and artistic vision. 
            Join us in redefining the boundaries of the digital landscape.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <a href="#features" className="btn btn-primary">Discover More</a>
            <a href="#about" className="btn" style={{ border: '1px solid var(--glass-border)' }}>Our Story</a>
          </div>
        </div>
      </Section>

      <Section id="features">
        <h2 style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center' }}>
          Powerful <span className="gradient-text">Capabilities</span>
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          width: '100%'
        }}>
          {[
            { title: "Visual Excellence", desc: "Pixel-perfect designs crafted with meticulous attention to every pixel and transition." },
            { title: "Dynamic Logic", desc: "Seamless interaction models that bring static interfaces to life through motion." },
            { title: "Cloud Integration", desc: "Scalable architecture designed to handle modern application demands with ease." }
          ].map((feature, i) => (
            <div key={i} className="glass-card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="about">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '4rem',
          alignItems: 'center'
        }}>
          <div className="glass-card" style={{ padding: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our Vision</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              At NeonLabs, we believe that the web should be more than just a collection of pages. 
              It should be a canvas for creativity and a portal to new worlds.
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              Founded in 2024, we've spent every moment perfecting the art of digital storytelling through 
              clean code and bold aesthetics.
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>
              Pushing the <span className="gradient-text">Envelope</span> of Creative Design
            </h2>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)' }}>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>✓</span> 
                Leading edge performance optimization
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>✓</span> 
                User-centric interaction patterns
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>✓</span> 
                Modern accessible interfaces
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <footer style={{ 
        padding: '4rem 2rem', 
        borderTop: '1px solid var(--glass-border)',
        textAlign: 'center',
        background: 'var(--surface-color)'
      }}>
        <div className="container">
          <div className="logo" style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '2rem' }}>
            <span className="gradient-text">NEON</span>LABS
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            © 2026 NeonLabs. All rights reserved. Built with precision and passion.
          </p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Twitter</a>
            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>LinkedIn</a>
            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
