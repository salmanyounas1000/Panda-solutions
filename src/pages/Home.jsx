import { Link } from 'react-router-dom'
import { products, companyInfo } from '../data/products'
import heroImage from '../assets/images/Hero-Section-Image.jpg'
import solventProduct from '../assets/images/solvent_product.jpg'

function Home() {
    const features = [
        'Pakistan Standards Certified',
        'ASTM D2564 Compliant',
        'Nationwide Distribution',
        'OEM & Private Labeling',
    ]

    const marqueeItems = [...features, ...features]

    return (
        <div>
            {/* Hero Section */}
            <section className="pt-4 pb-8 md:pb-12">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                Since {companyInfo.established}
                            </span>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                            {/* Left: Title, Subheading, Buttons */}
                            <div>
                                <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-medium text-panda-text leading-tight tracking-tighter mb-6">
                                    Professional PVC jointing solutions.
                                </h1>
                                <p className="text-panda-muted text-lg leading-relaxed mb-8">
                                    Manufacturer and distributor of premium PVC solvent cement and
                                    sanitary products. Trusted by hardware stores, plumbers, and
                                    contractors across Pakistan.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <Link to="/products" className="btn-dark">
                                        View Products
                                        <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                    <Link to="/contact" className="btn-secondary">
                                        Contact for Inquiry
                                        <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>

                            {/* Right: Hero Image */}
                            <div className="flex items-center justify-center">
                                <div className="rounded-2xl w-full h-64 md:h-80 flex items-center justify-center overflow-hidden border border-[#292929]/10 bg-panda-card-bg">
                                    <img
                                        src={heroImage}
                                        alt="Professional PVC jointing solutions"
                                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Marquee Features Strip */}
            <section className="py-6 border-y border-[#292929]/10 overflow-hidden">
                <div className="marquee-container">
                    <div className="marquee-content">
                        {marqueeItems.map((item, index) => (
                            <div key={index} className="flex items-center gap-8 mx-8">
                                <span className="w-5 h-5 rounded-full bg-[#292929] flex items-center justify-center text-white text-xs font-bold">
                                    ✓
                                </span>
                                <span className="text-panda-text text-sm font-medium whitespace-nowrap">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Preview */}
            <section className="section-padding">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-8">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                Our Products
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-panda-text tracking-tighter mb-12 max-w-3xl">
                            Professional-grade PVC bonding solutions.
                        </h2>

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Primary Product */}
                            <Link to="/products" className="group border border-[#292929]/20 rounded-2xl p-6 hover:border-[#292929]/40 transition-colors block">
                                <div className="rounded-xl h-64 mb-6 flex items-center justify-center overflow-hidden bg-panda-card-bg">
                                    <img
                                        src={solventProduct}
                                        alt={products.solvent.name}
                                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <h3 className="text-xl font-medium mb-2 group-hover:text-panda-primary transition-colors">{products.solvent.name}</h3>
                                <p className="text-panda-muted text-sm mb-4 leading-relaxed">{products.solvent.description}</p>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {products.solvent.packagingSizes.map((size) => (
                                        <span key={size} className="text-xs bg-[#292929]/5 text-panda-text px-3 py-1.5 rounded-full">
                                            {size}
                                        </span>
                                    ))}
                                </div>
                                <div className="text-[#292929] font-medium text-sm inline-flex items-center gap-1 group-hover:underline">
                                    Learn More
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>

                            {/* Secondary Product */}
                            <Link to="/products" className="group border border-[#292929]/20 rounded-2xl p-6 hover:border-[#292929]/40 transition-colors block">
                                <div className="bg-[#292929]/5 rounded-xl h-64 mb-6 flex items-center justify-center">
                                    <div className="w-20 h-20 bg-[#292929]/10 rounded-full flex items-center justify-center">
                                        <svg className="w-10 h-10 text-[#292929]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                        </svg>
                                    </div>
                                </div>
                                <h3 className="text-xl font-medium mb-2 group-hover:text-panda-primary transition-colors">Waste Pipe</h3>
                                <p className="text-panda-muted text-sm mb-4 leading-relaxed">{products.wastePipe.description}</p>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {products.wastePipe.useCases.slice(0, 3).map((use) => (
                                        <span key={use} className="text-xs bg-[#292929]/5 text-panda-text px-3 py-1.5 rounded-full">
                                            {use}
                                        </span>
                                    ))}
                                </div>
                                <div className="text-[#292929] font-medium text-sm inline-flex items-center gap-1 group-hover:underline">
                                    Learn More
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why PANDA */}
            <section className="section-padding">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-8">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                Why Choose Us
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-panda-text tracking-tighter mb-12 max-w-3xl">
                            Reliable quality and nationwide reach.
                        </h2>

                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                        </svg>
                                    ),
                                    title: 'Certified Quality',
                                    description: 'Pakistan Standards certified and ASTM D2564 compliant products.'
                                },
                                {
                                    icon: (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    ),
                                    title: 'Nationwide Reach',
                                    description: 'Distribution network covering all major cities across Pakistan.'
                                },
                                {
                                    icon: (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    ),
                                    title: 'B2B Focus',
                                    description: 'Wholesale, bulk supply, OEM and private labeling services available.'
                                },
                            ].map((item) => (
                                <div key={item.title} className="border border-[#292929]/20 rounded-2xl p-6 text-center hover:border-[#292929]/40 transition-colors">
                                    <div className="w-12 h-12 mx-auto bg-[#292929] rounded-xl flex items-center justify-center text-white mb-4">
                                        {item.icon}
                                    </div>
                                    <h3 className="font-medium text-lg mb-2">{item.title}</h3>
                                    <p className="text-panda-muted text-sm">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section - Dark background, light button */}
            <section className="section-padding">
                <div className="container-main">
                    <div className="bg-[#292929] rounded-3xl p-8 md:p-12 text-center">
                        <h2 className="text-3xl md:text-4xl font-medium text-white tracking-tighter mb-4">
                            Ready to Partner with Us?
                        </h2>
                        <p className="text-white/60 max-w-xl mx-auto mb-8">
                            Contact us for wholesale inquiries, bulk orders, or OEM partnerships.
                            We're here to support your business needs.
                        </p>
                        <Link to="/contact" className="btn-light">
                            Get in Touch
                            <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
