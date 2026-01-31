import AnimatedSection from './AnimatedSection'
import { useInView } from '../hooks/useInView'
import './Products.css'

const products = [
  { name: 'তাজা দুধ', price: 'প্রতি লিটার', desc: 'প্রতিদিন সকালে সংগ্রহ করা তাজা দুধ', icon: '🥛' },
  { name: 'দই', price: 'প্রতি কেজি', desc: 'ঘরে বানানো টক দই', icon: '🫙' },
  { name: 'ঘি', price: 'প্রতি কেজি', desc: 'বিশুদ্ধ দেশি ঘি', icon: '🫕' },
]

export default function Products() {
  const [ref, isInView] = useInView()

  return (
    <section id="products" className="products">
      <div className="products-inner">
        <AnimatedSection>
          <h2>আমাদের পণ্য</h2>
          <p className="products-lead">
            ফার্ম থেকে সরাসরি তাজা ও স্বাস্থ্যসম্মত দুগ্ধজাত পণ্য।
          </p>
        </AnimatedSection>
        <div ref={ref} className={`product-grid ${isInView ? 'product-grid--visible' : ''}`}>
          {products.map((p, i) => (
            <div key={i} className="product-card" style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="product-icon">{p.icon}</span>
              <h3>{p.name}</h3>
              <p className="product-desc">{p.desc}</p>
              <p className="product-price">{p.price}</p>
              <a href="#contact" className="product-btn">অর্ডার করুন</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
