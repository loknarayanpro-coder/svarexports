import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" style={{ background: '#020617', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '5rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div className="grid-3" style={{ marginBottom: '4rem' }}>
          
          <div className="animate-fade-in-up">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.05em', color: 'white' }}>SVAR EXPORTS</span>
            </div>
            <p className="text-muted" style={{ marginBottom: '2rem', maxWidth: '100%' }}>
              Your Reliable Partner for International Business. We bring the best of India to the world.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'var(--clr-text-muted)', transition: 'color var(--transition-smooth)' }} onMouseOver={e => e.target.style.color = 'var(--clr-accent-light)'} onMouseOut={e => e.target.style.color = 'var(--clr-text-muted)'}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" style={{ color: 'var(--clr-text-muted)', transition: 'color var(--transition-smooth)' }} onMouseOver={e => e.target.style.color = 'var(--clr-accent-light)'} onMouseOut={e => e.target.style.color = 'var(--clr-text-muted)'}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5 2.8 12.3 3 10.5c1.1.6 2.4.7 3.6.5C1 8.8 1 5 1 5c1.4.8 3 .8 4 .5C3 3 5.4 2.8 7 4.5c3.2-2.8 7-2.6 10.5-1.5-1-1.6-2.5-2.2-4-2.5 1-.9 2.5-1.1 3.5-.5z"/></svg>
              </a>
              <a href="#" style={{ color: 'var(--clr-text-muted)', transition: 'color var(--transition-smooth)' }} onMouseOver={e => e.target.style.color = 'var(--clr-accent-light)'} onMouseOut={e => e.target.style.color = 'var(--clr-text-muted)'}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" style={{ color: 'var(--clr-text-muted)', transition: 'color var(--transition-smooth)' }} onMouseOver={e => e.target.style.color = 'var(--clr-accent-light)'} onMouseOut={e => e.target.style.color = 'var(--clr-text-muted)'}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          <div className="animate-fade-in-up delay-100">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#fff' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li><button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: 'none', border: 'none', color: 'var(--clr-text-muted)', cursor: 'pointer', fontSize: '1rem' }}>Home</button></li>
              <li><button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: 'none', border: 'none', color: 'var(--clr-text-muted)', cursor: 'pointer', fontSize: '1rem' }}>About Us</button></li>
              <li><button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: 'none', border: 'none', color: 'var(--clr-text-muted)', cursor: 'pointer', fontSize: '1rem' }}>Products</button></li>
              <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: 'none', border: 'none', color: 'var(--clr-text-muted)', cursor: 'pointer', fontSize: '1rem' }}>Services</button></li>
            </ul>
          </div>

          <div className="animate-fade-in-up delay-200">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#fff' }}>Contact Info</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <MapPin size={24} color="var(--clr-accent-light)" style={{ flexShrink: 0 }} />
                <span className="text-muted">39/11, Pudhu Road, Peravurani, Thanjavur - 614804</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Phone size={24} color="var(--clr-accent-light)" style={{ flexShrink: 0 }} />
                <span className="text-muted">+91 9597141710<br />+91 9994314674</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Mail size={24} color="var(--clr-accent-light)" style={{ flexShrink: 0 }} />
                <span className="text-muted">svarexports@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>
            &copy; {new Date().getFullYear()} SVAR EXPORTS. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            style={{ 
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff', width: '40px', height: '40px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'var(--transition-smooth)'
            }}
            onMouseOver={e => e.currentTarget.style.background = 'var(--clr-accent)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
