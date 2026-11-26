import { Link } from 'react-router-dom'
import { companyInfo, socialLinks } from '../data/products'
import logo from '../assets/images/PANDA logo.svg'

const platformIcons = {
    website: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-8.5 6h17m-17 6h17"
            />
        </svg>
    ),
    facebook: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    ),
    tiktok: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.74a4.85 4.85 0 01-1.01-.05z" />
        </svg>
    ),
}

function SocialLinks() {
    return (
        <section className="py-10 md:py-16">
            <div className="container-main">
                <div className="max-w-lg mx-auto section-box p-6 sm:p-8">
                    {/* Brand Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center mb-4">
                            <img src={logo} alt="Panda Solutions" className="h-16 w-auto" />
                        </div>
                        <div className="flex items-center justify-center gap-2 mb-3">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-xs font-medium text-panda-muted uppercase tracking-wide">
                                Official Links
                            </span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-medium text-panda-text tracking-tighter mb-2">
                            {companyInfo.brandName}
                        </h1>
                        <p className="text-sm text-panda-muted">
                            {companyInfo.tagline} • {companyInfo.parentCompany}
                        </p>
                    </div>

                    {/* Links Stack */}
                    <div className="space-y-3">
                        {socialLinks.map((item) => (
                            <a
                                key={item.id}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-between gap-4 border border-[#292929]/20 rounded-2xl p-4 bg-transparent hover:bg-[#292929] hover:border-[#292929] transition-all duration-300"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="w-11 h-11 rounded-xl bg-[#292929] text-white group-hover:bg-[#EBE9DF] group-hover:text-[#292929] flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                                        {platformIcons[item.id]}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-medium text-base text-panda-text group-hover:text-white transition-colors duration-300">
                                            {item.name}
                                        </p>
                                        <p className="text-xs text-panda-muted group-hover:text-white/60 truncate transition-colors duration-300">
                                            {item.handle}
                                        </p>
                                    </div>
                                </div>

                                <svg
                                    className="w-5 h-5 text-[#292929] group-hover:text-white group-hover:translate-x-1 transition-all duration-300 flex-shrink-0"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        ))}
                    </div>

                    {/* Quick Internal Navigation */}
                    <div className="mt-8 pt-6 border-t border-[#292929]/10 flex flex-wrap items-center justify-center gap-3">
                        <Link to="/products" className="btn-secondary">
                            View Products
                            <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                        <Link to="/contact" className="btn-dark">
                            Business Inquiry
                            <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SocialLinks
