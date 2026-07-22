import { ShieldCheck, Package, HeadphonesIcon } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Quality Products',
      desc: 'We adhere to the highest international quality standards, ensuring our products are fresh, authentic, and premium grade.',
      icon: <ShieldCheck size={32} color="var(--clr-accent-light)" />
    },
    {
      id: 2,
      title: 'Best Packing and Safety',
      desc: 'Our advanced packaging techniques preserve natural flavor and extend shelf life, ensuring complete safety during transit.',
      icon: <Package size={32} color="var(--clr-accent-light)" />
    },
    {
      id: 3,
      title: 'Best After-Sale Service',
      desc: 'We provide dedicated support and seamless logistics coordination even after your cargo has been successfully delivered.',
      icon: <HeadphonesIcon size={32} color="var(--clr-accent-light)" />
    }
  ];

  return (
    <section id="services" className="section" style={{ background: 'var(--clr-bg-dark)' }}>
      <div className="container">
        <div className="grid-2">
          
          <div className="animate-fade-in-up">
            <h3 style={{ color: 'var(--clr-accent-light)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', marginBottom: '1rem', fontWeight: 600 }}>Why Choose Us</h3>
            <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>SERVICES</h2>
            <div style={{ height: '4px', width: '60px', background: 'var(--clr-accent)', borderRadius: '2px', marginBottom: '2rem' }}></div>
            
            <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>
              Service is crucial in the export business as it ensures smooth operations, compliance with regulations, logistics coordination, market access, risk management, and customer satisfaction for successful international trade.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {services.map((svc, index) => (
              <div key={svc.id} className="glass-card animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 100}ms`, padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ 
                  background: 'rgba(59,130,246,0.1)', padding: '1rem', borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(59,130,246,0.2)'
                }}>
                  {svc.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{svc.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.95rem' }}>{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
