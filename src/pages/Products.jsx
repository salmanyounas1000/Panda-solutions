import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import solventProduct from '../assets/images/solvent_product.jpg'

function Products() {
    const [lightboxImage, setLightboxImage] = useState(null)

    return (
        <div>
            {/* Lightbox Overlay */}
            {lightboxImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
                    onClick={() => setLightboxImage(null)}
                >
                    <img
                        src={lightboxImage}
                        alt="Enlarged view"
                        className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-fade-in"
                    />
                    <button
                        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                        onClick={() => setLightboxImage(null)}
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <p className="absolute bottom-6 left-0 right-0 text-center text-white/50 text-sm">
                        Click anywhere to close
                    </p>
                </div>
            )}

            {/* Page Header */}
            <section className="py-12 md:py-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                Products
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-medium text-panda-text tracking-tighter mb-4">
                            Our Products
                        </h1>
                        <p className="text-panda-muted max-w-2xl text-lg">
                            Professional-grade PVC bonding solutions and sanitary products.
                            Technical specifications and packaging options for your requirements.
                        </p>
                    </div>
                </div>
            </section>

            {/* PVC Solvent Cement */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="grid lg:grid-cols-2 gap-12 items-start">
                            {/* Product Image */}
                            <div className="bg-panda-card-bg rounded-2xl p-8 lg:p-12 flex items-center justify-center min-h-[400px] lg:sticky lg:top-24 border border-[#292929]/10">
                                <div
                                    className="cursor-zoom-in group w-full h-full flex items-center justify-center"
                                    onClick={() => setLightboxImage(solventProduct)}
                                >
                                    <div className="relative w-full h-[400px]">
                                        <img
                                            src={solventProduct}
                                            alt={products.solvent.name}
                                            className="w-full h-full object-cover object-center rounded-lg shadow-sm group-hover:shadow-md transition-all duration-300"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors rounded-lg flex items-center justify-center">
                                            <span className="text-white opacity-0 group-hover:opacity-100 bg-black/50 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm transition-all transform translate-y-2 group-hover:translate-y-0">
                                                Click to Enlarge
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Product Details */}
                            <div>
                                <h2 className="text-2xl md:text-3xl font-medium text-panda-text tracking-tighter mb-2">
                                    {products.solvent.name}
                                </h2>
                                <p className="text-panda-muted font-medium mb-6">{products.solvent.brand}</p>
                                <p className="text-panda-muted mb-8 leading-relaxed">
                                    {products.solvent.description}
                                </p>

                                {/* Specifications */}
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Technical Specifications
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="border border-[#292929]/20 rounded-xl p-4">
                                                <p className="text-xs text-panda-muted mb-1">Chemical Type</p>
                                                <p className="font-medium text-sm">{products.solvent.chemicalType}</p>
                                            </div>
                                            <div className="border border-[#292929]/20 rounded-xl p-4">
                                                <p className="text-xs text-panda-muted mb-1">Viscosity</p>
                                                <p className="font-medium text-sm">{products.solvent.viscosity}</p>
                                            </div>
                                            <div className="border border-[#292929]/20 rounded-xl p-4">
                                                <p className="text-xs text-panda-muted mb-1">Drying Time</p>
                                                <p className="font-medium text-sm">{products.solvent.dryingTime}</p>
                                            </div>
                                            <div className="border border-[#292929]/20 rounded-xl p-4">
                                                <p className="text-xs text-panda-muted mb-1">Shelf Life</p>
                                                <p className="font-medium text-sm">{products.solvent.shelfLife}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Compatibility
                                        </h3>
                                        <div className="flex gap-2">
                                            {products.solvent.compatibility.map((item) => (
                                                <span key={item} className="bg-[#292929] text-white px-4 py-2 rounded-full text-sm font-medium">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Available Colors
                                        </h3>
                                        <div className="flex gap-2">
                                            {products.solvent.colors.map((color) => (
                                                <span key={color} className="border border-[#292929]/20 text-panda-text px-4 py-2 rounded-full text-sm font-medium">
                                                    {color}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Packaging Sizes
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {products.solvent.packagingSizes.map((size) => (
                                                <span key={size} className="border border-[#292929]/20 text-panda-text px-4 py-2 rounded-full text-sm font-medium">
                                                    {size}
                                                </span>
                                            ))}
                                        </div>
                                        <p className="text-xs text-panda-muted mt-2">
                                            Available in: {products.solvent.packagingTypes.join(', ')}
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Certifications
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {products.solvent.certifications.map((cert) => (
                                                <span key={cert} className="bg-[#292929] text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {cert}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Features
                                        </h3>
                                        <ul className="space-y-2">
                                            {products.solvent.features.map((feature) => (
                                                <li key={feature} className="flex items-center gap-2 text-sm text-panda-muted">
                                                    <svg className="w-4 h-4 text-[#292929]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Waste Pipe */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="grid lg:grid-cols-2 gap-12 items-start">
                            {/* Product Details */}
                            <div className="order-2 lg:order-1">
                                <h2 className="text-2xl md:text-3xl font-medium text-panda-text tracking-tighter mb-2">
                                    Waste Pipe
                                </h2>
                                <p className="text-panda-muted font-medium mb-6">{products.wastePipe.brand}</p>
                                <p className="text-panda-muted mb-8 leading-relaxed">
                                    {products.wastePipe.description}
                                </p>

                                {/* Specifications */}
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Specifications
                                        </h3>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="border border-[#292929]/20 rounded-xl p-4">
                                                <p className="text-xs text-panda-muted mb-1">Material</p>
                                                <p className="font-medium text-sm">{products.wastePipe.material}</p>
                                            </div>
                                            <div className="border border-[#292929]/20 rounded-xl p-4">
                                                <p className="text-xs text-panda-muted mb-1">Length</p>
                                                <p className="font-medium text-sm">{products.wastePipe.length}</p>
                                            </div>
                                            <div className="border border-[#292929]/20 rounded-xl p-4 col-span-2">
                                                <p className="text-xs text-panda-muted mb-1">Color</p>
                                                <p className="font-medium text-sm">{products.wastePipe.color}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Suitable For
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {products.wastePipe.useCases.map((use) => (
                                                <span key={use} className="border border-[#292929]/20 text-panda-text px-4 py-2 rounded-full text-sm font-medium">
                                                    {use}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Sales Options
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {products.wastePipe.salesOptions.map((option) => (
                                                <span key={option} className="bg-[#292929] text-white px-4 py-2 rounded-full text-sm font-medium">
                                                    {option}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-medium uppercase text-panda-muted tracking-wide mb-3">
                                            Features
                                        </h3>
                                        <ul className="space-y-2">
                                            {products.wastePipe.features.map((feature) => (
                                                <li key={feature} className="flex items-center gap-2 text-sm text-panda-muted">
                                                    <svg className="w-4 h-4 text-[#292929]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Product Image */}
                            <div className="order-1 lg:order-2 bg-[#292929]/5 rounded-2xl p-8 lg:p-12 flex items-center justify-center min-h-[400px] lg:sticky lg:top-24">
                                <div className="text-center">
                                    <div className="w-32 h-32 mx-auto bg-[#292929]/10 rounded-2xl flex items-center justify-center mb-4">
                                        <svg className="w-16 h-16 text-[#292929]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                        </svg>
                                    </div>
                                    <p className="text-panda-muted text-sm">Product Image Placeholder</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="bg-[#292929] rounded-3xl p-8 md:p-12 text-center">
                        <h2 className="text-2xl md:text-3xl font-medium text-white tracking-tighter mb-4">
                            Need Product Information?
                        </h2>
                        <p className="text-white/60 max-w-xl mx-auto mb-6">
                            Contact us for detailed specifications, bulk pricing, or OEM inquiries.
                        </p>
                        <Link to="/contact" className="btn-light">
                            Contact for Inquiry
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

export default Products
