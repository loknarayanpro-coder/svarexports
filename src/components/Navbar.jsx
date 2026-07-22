import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 50,
      transition: 'all 0.3s ease',
      background: isScrolled ? 'rgba(2, 6, 23, 0.8)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
      padding: isScrolled ? '1rem 0' : '1.5rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }} onClick={() => scrollTo('home')}>
          <div style={{ background: '#fff', padding: '0.25rem', borderRadius: '8px' }}>
            <img src="/assets/svar-exports-YZ9nwkj72MHKg4oN.png" alt="SVAR Exports Logo" style={{ height: '40px' }} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.05em' }}>SVAR EXPORTS</span>
        </div>

        {/* Desktop Menu */}
        <div style={{ display: 'none' }} className="nav-links">
          {['home', 'about', 'products', 'services'].map((item) => (
            <button 
              key={item}
              className="nav-item"
              onClick={() => scrollTo(item)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--clr-text-main)',
                textTransform: 'capitalize',
                fontSize: '1rem',
                fontWeight: 500,
                cursor: 'pointer',
                opacity: 0.9,
                position: 'relative'
              }}
            >
              {item}
            </button>
          ))}
          <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
            Contact us
          </button>
        </div>
        
        <style>{`
          @media (min-width: 768px) {
            .nav-links { display: flex !important; gap: 2.5rem; alignItems: center; }
            .mobile-menu-btn { display: none !important; }
          }
        `}</style>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%', left: 0, width: '100%',
          background: 'rgba(2, 6, 23, 0.95)',
          backdropFilter: 'blur(12px)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}>
          {['home', 'about', 'products', 'services', 'contact'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollTo(item)}
              style={{
                background: 'none', border: 'none', color: '#fff',
                textTransform: 'capitalize', fontSize: '1.25rem',
                cursor: 'pointer', textAlign: 'left',
                padding: '0.5rem 0'
              }}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
