import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import SocialLinks from './pages/SocialLinks'
import ScrollToTop from './components/ScrollToTop'
import SmoothScroll from './components/SmoothScroll'

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <ScrollToTop />
            <SmoothScroll />
            <Header />
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/social-links" element={<SocialLinks />} />
                </Routes>
            </main>
            <Footer />
        </div>
    )
}

export default App
