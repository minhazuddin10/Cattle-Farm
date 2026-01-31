import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <h1>প্রাকৃতিক গরুর ফার্ম</h1>
          <p>তাজা দুধ ও সুস্থ গরু — আপনার পরিবারের জন্য বিশুদ্ধ খাবার</p>
          <a
            href="#products"
            className="hero-cta"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            আমাদের পণ্য দেখুন
          </a>
        </div>
        <div className="hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=800&q=90"
            alt="গরুর ফার্ম"
            className="hero-image"
          />
        </div>
      </div>
      <div className="hero-scroll" aria-hidden="true">↓</div>
    </section>
  )
}
