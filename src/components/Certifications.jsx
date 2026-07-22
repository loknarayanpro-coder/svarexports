import { ShieldCheck } from 'lucide-react';
import fssaiLogo from '../assets/food-license-registration-service-YX4b4bNQRKc9ax2B.jpg';
import apedaLogo from '../assets/ri8-solutions-apeda-registration-2-mxB7B7BVvWC2bERE.jpg';
import msmeLogo from '../assets/msme_4k.png';
import coirLogo from '../assets/coir_4k.png';

export default function Certifications() {
  const certs = [
    {
      title: 'FSSAI License',
      image: fssaiLogo,
      description: 'Certified by the Food Safety and Standards Authority of India for safe, quality food processing and export.'
    },
    {
      title: 'APEDA Registration',
      image: apedaLogo,
      description: 'Registered with the Agricultural and Processed Food Products Export Development Authority of India.'
    },
    {
      title: 'Coir Board Registration',
      image: coirLogo,
      description: 'Registered with the Coir Board, Ministry of MSME, Government of India for the export of premium coir products.'
    },
    {
      title: 'MSME Registration',
      image: msmeLogo,
      description: 'Registered under the Ministry of Micro, Small & Medium Enterprises, Government of India.'
    }
  ];

  return (
    <section id="certifications" className="section" style={{ background: 'var(--clr-primary)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="animate-fade-in-up">
          <h3 style={{ color: 'var(--clr-accent-light)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', marginBottom: '1rem', fontWeight: 600 }}>Trust & Compliance</h3>
          <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>Our Certifications</h2>
          <div style={{ height: '4px', width: '60px', background: 'var(--clr-accent)', margin: '0 auto', borderRadius: '2px' }}></div>
        </div>

        <div className="grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
          {certs.map((cert, index) => (
            <div 
              key={index} 
              className={`glass-card ${index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div style={{ padding: '1.5rem', background: 'var(--clr-primary-light)', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <ShieldCheck color="var(--clr-accent)" size={28} />
                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{cert.title}</h3>
              </div>
              {cert.image ? (
                <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center', background: 'white', minHeight: '264px' }}>
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    style={{ maxHeight: '200px', maxWidth: '100%', objectFit: 'contain' }}
                  />
                </div>
              ) : (
                <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(255,255,255,0.02)', minHeight: '264px' }}>
                  <div style={{ padding: '2rem', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <ShieldCheck color="var(--clr-accent)" size={64} />
                  </div>
                </div>
              )}
              <div style={{ padding: '1.5rem', background: 'var(--clr-primary-light)' }}>
                <p className="text-muted" style={{ fontSize: '0.95rem', margin: 0 }}>{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
