export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid-2">
          <div className="animate-fade-in-up">
            <h3 style={{ color: 'var(--clr-accent-light)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', marginBottom: '1rem', fontWeight: 600 }}>About Our Company</h3>
            <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
              Top Exporter: Your Reliable Partner for International Business
            </h2>
            <div style={{ height: '4px', width: '60px', background: 'var(--clr-accent)', borderRadius: '2px', marginBottom: '2rem' }}></div>
            
            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '1.125rem', lineHeight: '1.8' }}>
              Our company is primarily engaged in the export of vegetables, groceries, coir products, granites, and other agricultural commodities, along with the import of premium-quality apples from Poland and Iran. 
            </p>
            <p className="text-muted" style={{ marginBottom: '2.5rem', fontSize: '1.125rem', lineHeight: '1.8' }}>
              Most of our export products are sourced directly from our own farms and fields, ensuring superior freshness and consistent quality. We maintain well-organized storage facilities and distribute our goods in bulk to a wide range of institutional clients, including exporters and manufacturers. Our packaging and handling processes follow strict quality standards to preserve the natural flavor, authenticity, and shelf life of every product we deliver.
            </p>
            
            <button className="btn btn-primary" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
              Read More
            </button>
          </div>
          <div className="animate-fade-in-up delay-200">
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute', top: '-20px', left: '-20px', right: '20px', bottom: '20px',
                border: '2px solid var(--clr-accent)', borderRadius: 'var(--radius-lg)', zIndex: 0
              }}></div>
              <img 
                src="/assets/about_fields.png" 
                alt="Agricultural Fields" 
                style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-lg)', position: 'relative', zIndex: 1, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
