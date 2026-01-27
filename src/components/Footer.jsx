import { Link } from 'react-router-dom'
import { companyInfo, contactInfo } from '../data/products'
import logo from '../assets/images/PANDA logo.svg'

function Footer() {
    const currentYear = new Date().getFullYear()

    const menuLinks = [
        { to: '/', label: 'Home' },
        { to: '/products', label: 'Products' },
        { to: '/about', label: 'About Us' },
        { to: '/contact', label: 'Contact' },
    ]

    const socialLinks = [
        {
            name: 'Facebook',
            href: 'https://facebook.com',
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            )
        }
    ]

    return (
        <footer className="bg-[#292929]">
            {/* Main Footer Content */}
            <div className="container-main py-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
                    {/* Left: Brand, Description */}
                    <div className="md:col-span-4">
                        <Link to="/" className="inline-block mb-2 group">
                            <span className="text-3xl font-bold text-white tracking-tight">Panda</span>
                        </Link>
                        <p className="text-white/70 text-sm font-medium mb-4">Easy way to fix</p>
                        <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
                            {companyInfo.tagline}. Trusted PVC bonding solutions across Pakistan since {companyInfo.established}.
                        </p>
                    </div>

                    {/* Right: Menu Columns */}
                    <div className="md:col-span-8">
                        <div className="grid grid-cols-3 gap-8">
                            {/* Menu */}
                            <div>
                                <h4 className="font-medium mb-4 text-xs uppercase tracking-widest text-white/40">
                                    Menu
                                </h4>
                                <ul className="space-y-2">
                                    {menuLinks.map((link) => (
                                        <li key={link.to}>
                                            <Link
                                                to={link.to}
                                                className="text-white hover:text-white/80 text-sm transition-colors duration-200"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Contact */}
                            <div>
                                <h4 className="font-medium mb-4 text-xs uppercase tracking-widest text-white/40">
                                    Contact
                                </h4>
                                <ul className="space-y-2 text-sm text-white">
                                    <li>{contactInfo.phone}</li>
                                    <li>{contactInfo.email}</li>
                                    <li>{contactInfo.address}</li>
                                </ul>
                            </div>

                            {/* Social */}
                            <div>
                                <h4 className="font-medium mb-4 text-xs uppercase tracking-widest text-white/40">
                                    Social
                                </h4>
                                <ul className="space-y-2">
                                    {socialLinks.map((social) => (
                                        <li key={social.name}>
                                            <a
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-white hover:text-white/80 text-sm transition-colors duration-200 inline-flex items-center gap-2"
                                            >
                                                {social.name}
                                                {social.icon}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom: Copyright */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
                    <p>
                        © {currentYear} {companyInfo.parentCompany}. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <span className="hover:text-white/50 cursor-pointer transition-colors">Privacy Policy</span>
                        <span className="hover:text-white/50 cursor-pointer transition-colors">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
