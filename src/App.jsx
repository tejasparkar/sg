import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Mail, Phone, Instagram, Linkedin } from 'lucide-react';

export default function InteriorDesignPortfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const sections = ['home', 'about', 'portfolio', 'services', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    { title: 'Modern Penthouse', category: 'Residential', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800' },
    { title: 'Luxury Villa', category: 'Residential', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800' },
    { title: 'Contemporary Office', category: 'Commercial', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800' },
    { title: 'Minimalist Apartment', category: 'Residential', img: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800' },
    { title: 'Boutique Hotel', category: 'Hospitality', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800' },
    { title: 'Urban Loft', category: 'Residential', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800' },
  ];

  const services = [
    { title: 'Residential Design', desc: 'Transform your home into a personalized sanctuary' },
    { title: 'Commercial Spaces', desc: 'Create inspiring workplaces that boost productivity' },
    { title: 'Space Planning', desc: 'Optimize every square foot for functionality and beauty' },
    { title: 'Custom Furniture', desc: 'Bespoke pieces tailored to your unique style' },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.5}px)`,
  };

  const fadeInStyle = (delay) => ({
    opacity: scrollY > delay ? 1 : 0,
    transform: scrollY > delay ? 'translateY(0)' : 'translateY(30px)',
    transition: 'opacity 0.8s ease, transform 0.8s ease',
  });

  return (
    <div className="bg-neutral-50 text-neutral-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-light tracking-wider">
            SANDEEP <span className="font-semibold">GODEN</span>
          </div>
          
          <div className="hidden md:flex gap-8">
            {['home', 'about', 'portfolio', 'services', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm uppercase tracking-wide transition-colors ${
                  activeSection === item ? 'text-amber-600 font-medium' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            {['home', 'about', 'portfolio', 'services', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-6 py-3 text-sm uppercase tracking-wide hover:bg-neutral-100"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600)',
            ...parallaxStyle
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-6xl md:text-8xl font-light mb-4 tracking-wider">
            CRAFTING SPACES
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 tracking-wide">
            Where Design Meets Elegance
          </p>
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-sm uppercase tracking-wider transition-colors"
          >
            View Portfolio
          </button>
        </div>

        <button 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce"
        >
          <ChevronDown size={32} />
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div style={fadeInStyle(300)}>
            <img 
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800" 
              alt="Interior design"
              className="w-full h-[500px] object-cover shadow-2xl"
            />
          </div>
          
          <div style={fadeInStyle(500)}>
            <h2 className="text-5xl font-light mb-6 tracking-wide">About Sandeep</h2>
            <p className="text-neutral-600 text-lg leading-relaxed mb-4">
              With over 15 years of experience in transforming spaces into extraordinary environments, 
              Sandeep Goden brings a unique blend of creativity, functionality, and sophistication to every project.
            </p>
            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              From luxurious residential homes to cutting-edge commercial spaces, each design tells a story 
              of innovation, attention to detail, and timeless elegance.
            </p>
            <div className="flex gap-4 text-sm">
              <div>
                <div className="text-4xl font-light text-amber-600 mb-2">150+</div>
                <div className="text-neutral-600">Projects Completed</div>
              </div>
              <div>
                <div className="text-4xl font-light text-amber-600 mb-2">25+</div>
                <div className="text-neutral-600">Awards Won</div>
              </div>
              <div>
                <div className="text-4xl font-light text-amber-600 mb-2">15+</div>
                <div className="text-neutral-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-light text-center mb-16 tracking-wide">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div 
                key={idx}
                className="group relative overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow"
                style={fadeInStyle(200 * idx + 600)}
              >
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <div className="text-amber-400 text-xs uppercase tracking-wider mb-2">{project.category}</div>
                  <div className="text-white text-2xl font-light">{project.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-light text-center mb-16 tracking-wide">Services</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="p-8 bg-white shadow-lg hover:shadow-xl transition-shadow border-l-4 border-amber-600"
                style={fadeInStyle(200 * idx + 1500)}
              >
                <h3 className="text-2xl font-light mb-3">{service.title}</h3>
                <p className="text-neutral-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-light mb-8 tracking-wide">Let's Create Together</h2>
          <p className="text-neutral-300 text-lg mb-12">
            Ready to transform your space? Get in touch to discuss your next project.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12">
            <a href="mailto:sandeep@godendesigns.com" className="flex items-center gap-2 text-amber-400 hover:text-amber-300">
              <Mail size={20} />
              sandeep@godendesigns.com
            </a>
            <a href="tel:+919876543210" className="flex items-center gap-2 text-amber-400 hover:text-amber-300">
              <Phone size={20} />
              +91 98765 43210
            </a>
          </div>

          <div className="flex gap-6 justify-center">
            <a href="#" className="hover:text-amber-400 transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="hover:text-amber-400 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-neutral-400 py-8 px-6 text-center text-sm">
        <p>© 2024 Sandeep Goden Interior Design. All rights reserved.</p>
      </footer>
    </div>
  );
}