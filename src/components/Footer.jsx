import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} গরুর ফার্ম। সব права সংরক্ষিত।</p>
        <p className="footer-tag">প্রাকৃতিক দুধ, সুস্থ পরিবার 🐄</p>
      </div>
    </footer>
  )
}
