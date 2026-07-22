import { ArrowRight, Leaf, Apple, Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Products() {
  const navigate = useNavigate();
  
  const handleMouseMove = (e, id) => {
    const card = document.getElementById(id);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.transition = 'none';
  };

  const handleMouseLeave = (id) => {
    const card = document.getElementById(id);
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
  };

  const products = [
    {
      id: 'fresh-vegetables',
      name: 'Fresh Vegetables',
      description: 'High-quality fresh vegetables delivered from field to market. We export a wide variety of mixed fresh produce including Beans, Cauliflower, Drumstick, White Beans, Capsicum, Green & Red Chillies, as well as fresh fruits like Watermelon and Banana.',
      icon: <Leaf size={40} color="var(--clr-accent-light)" />,
      bgImage: '/assets/vegetables_bg.png'
    },
    {
      id: 'coconut',
      name: 'Coconut',
      description: 'Our coconuts are carefully selected based on size, maturity, and quality to meet international export standards. We oversee packaging and processing—including husking and deshelling—with rigorous quality assurance to maintain freshness, taste, and overall excellence.',
      icon: <Box size={40} color="var(--clr-accent-light)" />,
      bgImage: '/assets/coconuts_bg.png'
    },
    {
      id: 'apples',
      name: 'Apples',
      description: 'Imported premium-grade fresh apples directly from Poland, renowned for world-class fruit quality. We select Royal Gala, Red Delicious, Golden Delicious, and Granny Smith for their crisp texture and natural sweetness, handled under strict cold-storage controls to maintain orchard freshness.',
      icon: <Apple size={40} color="var(--clr-accent-light)" />,
      bgImage: '/assets/apples_bg.png'
    }
  ];

  return (
    <section id="products" className="section" style={{ background: 'var(--clr-primary)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="animate-fade-in-up">
          <h3 style={{ color: 'var(--clr-accent-light)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', marginBottom: '1rem', fontWeight: 600 }}>Explore our products</h3>
          <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>The quality we export and import</h2>
          <div style={{ height: '4px', width: '60px', background: 'var(--clr-accent)', margin: '0 auto', borderRadius: '2px' }}></div>
        </div>

        <div className="deck-layout" style={{ perspective: '2000px' }}>
          {products.map((product, index) => (
            <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 100}ms`, height: '100%' }}>
              <div 
                id={`card-${product.id}`}
                onClick={() => navigate(`/product/${product.id}`)} 
                onMouseMove={(e) => handleMouseMove(e, `card-${product.id}`)}
                onMouseLeave={() => handleMouseLeave(`card-${product.id}`)}
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  minHeight: '480px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  cursor: 'pointer',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  border: '1px solid rgba(255,255,255,0.05)'
                }} 
                className="product-card"
              >
                
                {/* Background Image */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, width: '100%', height: '100%',
                  backgroundImage: `url(${product.bgImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform 0.5s ease',
                  zIndex: 0
                }} className="product-bg"></div>
                
                {/* Gradient Overlay */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, width: '100%', height: '100%',
                  background: 'linear-gradient(to top, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.8) 40%, rgba(2,6,23,0.2) 100%)',
                  zIndex: 1
                }}></div>

                {/* Content */}
                <div style={{
                  position: 'relative',
                  padding: '2rem',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start'
                }}>
                  <div style={{
                    width: '64px', height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    {product.icon}
                  </div>
                  <h3 className="heading-md" style={{ marginBottom: '0.75rem' }}>{product.name}</h3>
                  <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {product.description}
                  </p>
                  
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }} style={{
                    background: 'none', border: 'none',
                    color: 'var(--clr-accent-light)',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    fontWeight: 600, fontSize: '1rem', cursor: 'pointer',
                    padding: 0, marginTop: 'auto'
                  }}>
                    See more <ArrowRight size={18} />
                  </button>
                </div>
                
                <style>{`
                  .product-card:hover .product-bg {
                    transform: scale(1.08);
                  }
                `}</style>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
