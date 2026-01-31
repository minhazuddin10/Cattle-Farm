import AnimatedSection from './AnimatedSection'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <AnimatedSection>
          <h2>আমাদের ফার্ম সম্পর্কে</h2>
          <div className="about-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=85"
              alt="আমাদের ফার্ম — গরু ও দুধ"
              className="about-image"
              loading="lazy"
            />
          </div>
          <p className="about-lead">
            আমরা প্রাকৃতিক ও স্বাস্থ্যসম্মত উপায়ে গরু পালন করি। আমাদের ফার্মে গরুগুলো খোলা জায়গায় থাকে এবং তাজা ঘাস ও পরিষ্কার খাবার পায়।
          </p>
        </AnimatedSection>
        <AnimatedSection className="about-features animate-in--stagger">
          <div className="feature">
            <span className="feature-icon">🌿</span>
            <h3>প্রাকৃতিক খাবার</h3>
            <p>ঘাস, ভুসি ও পুষ্টিকর খাদ্য দিয়ে গরু লালন-পালন</p>
          </div>
          <div className="feature">
            <span className="feature-icon">💧</span>
            <h3>পরিষ্কার পরিবেশ</h3>
            <p>নিয়মিত পরিষ্কার ও স্বাস্থ্যবিধি মেনে চলা</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🥛</span>
            <h3>তাজা দুধ</h3>
            <p>প্রতিদিন সকালে তাজা দুধ সংগ্রহ ও সরবরাহ</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
