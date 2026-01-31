import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Cattle from './components/Cattle'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Cattle />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
