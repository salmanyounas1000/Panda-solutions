import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/images/PANDA logo.svg'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/products', label: 'Products' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
    ]

    const headerBg = isHome
        ? (isScrolled ? 'header-blur' : 'header-transparent')
        : 'bg-[#EBE9DF]'

    return (
        <header className={`sticky top-0 z-50 py-4 transition-all duration-300 ${headerBg}`}>
            <div className="container-main">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0">
                        <img src={logo} alt="Panda Solutions" className="h-16 w-auto" />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center bg-[#292929] rounded-full px-1.5 py-1.5">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className={({ isActive }) =>
                                    `px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-[#EBE9DF] text-[#292929]'
                                        : 'text-white hover:text-white/80'
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center">
                        <Link to="/contact" className="btn-dark">
                            Get in Touch
                            <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-panda-text"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="md:hidden py-4 mt-4 border-t border-[#292929]/10">
                        <div className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    className={({ isActive }) =>
                                        `py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-[#292929] text-white' : 'text-panda-text hover:bg-[#292929]/10'
                                        }`
                                    }
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                            <Link
                                to="/contact"
                                className="mt-2 bg-[#292929] text-white py-3 px-4 rounded-xl text-sm font-medium text-center"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Get in Touch
                            </Link>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    )
}

export default Header
