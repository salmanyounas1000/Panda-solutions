import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { companyInfo } from '../data/products'

// Counter hook for animated number counting
function useCountUp(end, duration = 3000, startOnView = true) {
    const [count, setCount] = useState(0)
    const [hasStarted, setHasStarted] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
        if (!startOnView) {
            animateCount()
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasStarted) {
                    setHasStarted(true)
                    animateCount()
                }
            },
            { threshold: 0.5 }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => observer.disconnect()
    }, [end, duration, hasStarted, startOnView])

    const animateCount = () => {
        const startTime = Date.now()
        const endValue = typeof end === 'number' ? end : parseInt(end) || 0

        const animate = () => {
            const now = Date.now()
            const progress = Math.min((now - startTime) / duration, 1)

            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3)
            const currentCount = Math.floor(easeOut * endValue)

            setCount(currentCount)

            if (progress < 1) {
                requestAnimationFrame(animate)
            } else {
                setCount(endValue)
            }
        }

        requestAnimationFrame(animate)
    }

    return { count, ref }
}

function StatCard({ value, label, suffix = '' }) {
    const numericValue = typeof value === 'number' ? value : parseInt(value) || 0
    const { count, ref } = useCountUp(numericValue, 3000)

    return (
        <div ref={ref} className="text-center">
            <p className="text-4xl font-medium text-white mb-2">
                {typeof value === 'number' ? count : value}{suffix}
            </p>
            <p className="text-white/60 text-sm">{label}</p>
        </div>
    )
}

function About() {
    const yearsExperience = new Date().getFullYear() - companyInfo.established

    return (
        <div>
            {/* Page Header */}
            <section className="py-12 md:py-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                About Us
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-medium text-panda-text tracking-tighter mb-4">
                            About PANDA
                        </h1>
                        <p className="text-panda-muted max-w-2xl text-lg">
                            Manufacturer and distributor of quality PVC bonding solutions,
                            serving Pakistan's construction and plumbing industries since {companyInfo.established}.
                        </p>
                    </div>
                </div>
            </section>

            {/* Company Story */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-2xl md:text-3xl font-medium text-panda-text tracking-tighter mb-6">
                                    Our Story
                                </h2>
                                <div className="space-y-4 text-panda-muted leading-relaxed">
                                    <p>
                                        <strong className="text-panda-text">{companyInfo.brandName}</strong> is a product of{' '}
                                        <strong className="text-panda-text">{companyInfo.parentCompany}</strong>,
                                        established in {companyInfo.established} with a vision to provide reliable and
                                        professional-grade PVC bonding solutions to the Pakistani market.
                                    </p>
                                    <p>
                                        Starting as a small operation, we have grown to become a trusted name among hardware
                                        store owners, plumbers, and construction contractors across the country. Our commitment
                                        to quality and consistency has earned us a reputation for reliability.
                                    </p>
                                    <p>
                                        Today, PANDA products are available nationwide through our extensive distribution
                                        network, serving both retail customers and bulk buyers with equal dedication to
                                        quality and service.
                                    </p>
                                </div>
                            </div>
                            <div className="bg-[#292929] rounded-2xl p-8 lg:p-12">
                                <div className="grid grid-cols-2 gap-6">
                                    <StatCard value={yearsExperience} label="Years Experience" suffix="+" />
                                    <div className="text-center">
                                        <p className="text-4xl font-medium text-white mb-2">All</p>
                                        <p className="text-white/60 text-sm">Major Cities</p>
                                    </div>
                                    <StatCard value={2} label="Certifications" />
                                    <StatCard value={3} label="Year Shelf Life" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-8">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                What We Do
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-medium text-panda-text tracking-tighter mb-12 max-w-2xl">
                            From manufacturing to distribution, we handle it all.
                        </h2>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="border border-[#292929]/20 rounded-2xl p-6 hover:border-[#292929]/40 transition-colors">
                                <div className="w-12 h-12 bg-[#292929] rounded-xl flex items-center justify-center text-white mb-4">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                </div>
                                <h3 className="font-medium text-lg mb-2">Manufacturing</h3>
                                <p className="text-panda-muted text-sm">
                                    In-house production of PVC solvent cement meeting Pakistan Standards and ASTM D2564.
                                </p>
                            </div>

                            <div className="border border-[#292929]/20 rounded-2xl p-6 hover:border-[#292929]/40 transition-colors">
                                <div className="w-12 h-12 bg-[#292929] rounded-xl flex items-center justify-center text-white mb-4">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                                    </svg>
                                </div>
                                <h3 className="font-medium text-lg mb-2">Distribution</h3>
                                <p className="text-panda-muted text-sm">
                                    Nationwide network covering all major cities in Pakistan for reliable supply.
                                </p>
                            </div>

                            <div className="border border-[#292929]/20 rounded-2xl p-6 hover:border-[#292929]/40 transition-colors">
                                <div className="w-12 h-12 bg-[#292929] rounded-xl flex items-center justify-center text-white mb-4">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h3 className="font-medium text-lg mb-2">OEM / Private Labeling</h3>
                                <p className="text-panda-muted text-sm">
                                    Custom manufacturing and packaging solutions for businesses and distributors.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Target Customers */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-8">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                Who We Serve
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-medium text-panda-text tracking-tighter mb-12 max-w-2xl">
                            Trusted by professionals across the industry.
                        </h2>

                        <div className="grid md:grid-cols-3 gap-6">
                            {companyInfo.targetCustomers.map((customer) => (
                                <div key={customer} className="border border-[#292929]/20 rounded-2xl p-6 text-center hover:border-[#292929]/40 transition-colors">
                                    <div className="w-16 h-16 mx-auto bg-[#292929] rounded-xl flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <h3 className="font-medium text-lg">{customer}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Quality Standards */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="bg-[#292929] rounded-3xl p-8 md:p-12">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl md:text-3xl font-medium text-white tracking-tighter mb-4">
                                Quality Standards
                            </h2>
                            <p className="text-white/60 max-w-2xl mx-auto">
                                Our products are manufactured and tested to meet international quality standards.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                                <div className="w-14 h-14 mx-auto bg-white rounded-xl flex items-center justify-center mb-4">
                                    <svg className="w-7 h-7 text-[#292929]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                </div>
                                <h3 className="font-medium text-lg text-white mb-2">Pakistan Standards</h3>
                                <p className="text-white/60 text-sm">
                                    Certified by Pakistan Standards and Quality Control Authority
                                </p>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                                <div className="w-14 h-14 mx-auto bg-white rounded-xl flex items-center justify-center mb-4">
                                    <svg className="w-7 h-7 text-[#292929]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                    </svg>
                                </div>
                                <h3 className="font-medium text-lg text-white mb-2">ASTM D2564</h3>
                                <p className="text-white/60 text-sm">
                                    Compliant with American Society for Testing and Materials
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="section-box text-center">
                        <h2 className="text-2xl md:text-3xl font-medium text-panda-text tracking-tighter mb-4">
                            Interested in Working With Us?
                        </h2>
                        <p className="text-panda-muted max-w-xl mx-auto mb-6">
                            Whether you're a hardware store, plumber, or contractor, we're here to support
                            your PVC bonding needs.
                        </p>
                        <Link to="/contact" className="btn-dark">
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

export default About
