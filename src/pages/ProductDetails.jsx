import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useEffect } from 'react';

const productData = {
  'fresh-vegetables': {
    name: 'Fresh Vegetables',
    tagline: 'Farm fresh produce directly to your market.',
    bgImage: '/assets/vegetables_bg.png',
    description: 'High-quality fresh vegetables delivered from field to market. We export a wide variety of mixed fresh produce, carefully harvested and packaged to preserve their natural flavor and nutrients.',
    features: [
      'Exported Mixed Vegetables: Beans, Cauliflower, Drumstick, White Beans, Capsicum',
      'Exported Fresh Fruits: Watermelon, Banana',
      'Fresh Spices: Green & Red Chillies',
      'Strict quality & packaging standards',
      'Well-organized cold storage facilities'
    ]
  },
  'coconut': {
    name: 'Coconut',
    tagline: 'Premium coconuts and coconut products.',
    bgImage: '/assets/coconuts_bg.png',
    description: 'Our coconuts are carefully selected based on size, maturity, and quality to meet international export standards. We oversee packaging and processing to ensure the highest grade product reaches our clients.',
    features: [
      'Carefully selected for size, maturity, and quality',
      'Processing options: husking, de-husking, deshelling',
      'Derivatives available: coconut oil, milk, water',
      'Rigorous quality assurance procedures',
      'Maintains freshness, taste, and overall excellence'
    ]
  },
  'apples': {
    name: 'Apples',
    tagline: 'World-class apples from fertile orchards.',
    bgImage: '/assets/apples_bg.png',
    description: 'Imported premium-grade fresh apples directly from Poland, renowned for world-class fruit quality. Each consignment is sourced from trusted growers and handled under strict cold-storage controls.',
    features: [
      'Popular varieties: Royal Gala, Red Delicious, Golden Delicious, Granny Smith',
      'Carefully chosen for crisp texture and natural sweetness',
      'Handled under strict cold-storage controls',
      'Ideal for wholesale buyers, retailers, and food manufacturers',
      'Consistent quality and supply chain'
    ]
  }
};

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = productData[id];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="section flex-center" style={{ minHeight: '100vh' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Product not found</h2>
          <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/')}>Return Home</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Hero Banner */}
      <div style={{
        position: 'relative', height: '50vh', minHeight: '400px',
        backgroundImage: `url(${product.bgImage})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        marginBottom: '4rem', display: 'flex', alignItems: 'flex-end', padding: '3rem 0'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(to top, rgba(2,6,23,1) 0%, rgba(2,6,23,0.6) 50%, rgba(2,6,23,0.2) 100%)', zIndex: 1
        }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <button 
            onClick={() => navigate(-1)} 
            style={{ 
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', 
              color: 'white', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
              padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', cursor: 'pointer',
              marginBottom: '2rem', transition: 'var(--transition-fast)'
            }}
          >
            <ArrowLeft size={16} /> Back to Products
          </button>
          <h1 className="heading-xl" style={{ marginBottom: '0.5rem' }}>{product.name}</h1>
          <p className="heading-md text-muted" style={{ fontWeight: 400 }}>{product.tagline}</p>
        </div>
      </div>

      {/* Details Content */}
      <div className="container">
        <div className="grid-2" style={{ alignItems: 'flex-start' }}>
          <div className="animate-fade-in-up">
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--clr-accent-light)' }}>Product Overview</h2>
            <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '2rem' }}>
              {product.description}
            </p>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Key Specifications</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {product.features.map((feature, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '1.125rem' }}>
                  <CheckCircle color="var(--clr-accent)" size={24} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Inquiry Card */}
          <div className="glass-card animate-fade-in-up delay-200" style={{ background: 'var(--clr-primary)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Interested in {product.name}?</h3>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>
              We supply premium quality products in bulk for wholesale buyers and manufacturers. Contact us today for a detailed quotation.
            </p>
            <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>
              Request a Quote
            </button>
            <button className="btn btn-outline" style={{ width: '100%' }}>
              Call +91 9597141710
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
