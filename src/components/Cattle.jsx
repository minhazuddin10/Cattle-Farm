import AnimatedSection from './AnimatedSection'
import { useInView } from '../hooks/useInView'
import './Cattle.css'

const breeds = [
  { name: 'লাল সিন্ধি', desc: 'দুধের জন্য জনপ্রিয়, রোগ প্রতিরোধী', image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=500&q=80' },
  { name: 'হলস্টেইন ফ্রিজিয়ান', desc: 'উচ্চ দুধ উৎপাদন', image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=500&q=80' },
  { name: 'সাহিওয়াল', desc: 'গরম আবহাওয়ায় মানিয়ে নেয়', image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=500&q=80' },
  { name: 'দেশি গরু', desc: 'স্থানীয় ও টেকসই', image: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=500&q=80' },
]

export default function Cattle() {
  const [ref, isInView] = useInView()

  return (
    <section id="cattle" className="cattle">
      <div className="cattle-inner">
        <AnimatedSection>
          <h2>আমাদের গরুর প্রজাতি</h2>
          <p className="cattle-lead">
            বিভিন্ন প্রজাতির সুস্থ ও যত্নে লালিত গরু আমাদের ফার্মে রয়েছে।
          </p>
        </AnimatedSection>
        <div ref={ref} className={`breed-grid ${isInView ? 'breed-grid--visible' : ''}`}>
          {breeds.map((b, i) => (
            <div key={i} className="breed-card" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="breed-image-wrap">
                <img src={b.image} alt={b.name} className="breed-image" loading="lazy" />
              </div>
              <h3>{b.name}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
