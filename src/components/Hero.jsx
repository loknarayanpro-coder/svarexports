import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroVideo from '../assets/intro.mp4';

export default function Hero() {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      {/* Background Video */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', zIndex: 0
      }}>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)', transition: 'filter 1s ease-in-out', transform: 'scale(1.15)' }}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        {/* Gradient Overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(to bottom, rgba(2,6,23,0.8) 0%, rgba(2,6,23,0.3) 50%, rgba(2,6,23,1) 100%)'
        }}></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div className="animate-fade-in-up floating" style={{
            display: 'inline-block', padding: '0.5rem 1rem', 
            background: 'rgba(255, 95, 21, 0.1)', border: '1px solid rgba(255, 95, 21, 0.3)',
            borderRadius: 'var(--radius-full)', color: 'var(--clr-accent)',
            fontWeight: 600, fontSize: '0.875rem', marginBottom: '2rem', letterSpacing: '0.05em'
          }}>
            WELCOME TO SVAR EXPORTS
          </div>
          
          <h1 className="heading-xl animate-fade-in-up delay-100" style={{ marginBottom: '1.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
            Your Trusted Partner in Expanding Horizons and <span className="text-gradient-animate" style={{ fontWeight: 800 }}>Driving International Success</span>
          </h1>
          
          <p className="heading-md text-muted animate-fade-in-up delay-200" style={{ marginBottom: '2.5rem', fontWeight: 300 }}>
            Quality & Fresh Products | Our passion for your satisfaction.
          </p>
          
          <div className="animate-zoom-in delay-300" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => scrollTo('contact')} style={{ minWidth: '200px' }}>
              Connect with us <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('about')} style={{ minWidth: '200px' }}>
              Learn More
            </button>
          </div>
          
          {/* Mini Deck of Products */}
          <div className="animate-fade-in-up delay-400 hero-mini-deck-wrapper" style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="mini-deck" onClick={() => scrollTo('products')}>
              <div className="mini-card" style={{ transform: 'rotate(-10deg) translateX(-40px)', zIndex: 1 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>🥦 Fresh Vegetables</span>
              </div>
              <div className="mini-card" style={{ transform: 'scale(1.1)', zIndex: 3, border: '1px solid rgba(255, 95, 21, 0.5)' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--clr-accent)' }}>🥥 Coconuts</span>
              </div>
              <div className="mini-card" style={{ transform: 'rotate(10deg) translateX(40px)', zIndex: 1 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>🍎 Premium Apples</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
