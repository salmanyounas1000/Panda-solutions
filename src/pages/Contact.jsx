import { useState } from 'react'
import { contactInfo } from '../data/products'

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        inquiryType: '',
        message: ''
    })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        if (window.location.hostname === 'localhost') {
            e.preventDefault()
            setSubmitted(true)
        }
    }

    if (submitted) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center section-padding">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto bg-[#292929] rounded-full flex items-center justify-center mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-medium text-panda-text mb-2">Thank You!</h2>
                    <p className="text-panda-muted mb-6">
                        Your inquiry has been submitted. We'll get back to you shortly.
                    </p>
                    <button
                        onClick={() => { setSubmitted(false); setFormData({ name: '', company: '', email: '', phone: '', inquiryType: '', message: '' }) }}
                        className="btn-secondary"
                    >
                        Submit Another Inquiry
                        <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div>
            {/* Page Header */}
            <section className="py-12 md:py-16">
                <div className="container-main">
                    <div className="section-box">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="w-2 h-2 bg-[#292929] rounded-full"></span>
                            <span className="text-sm font-medium text-panda-muted uppercase tracking-wide">
                                Contact
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-medium text-panda-text tracking-tighter mb-4">
                            Contact Us
                        </h1>
                        <p className="text-panda-muted max-w-2xl text-lg">
                            Have questions about our products or interested in bulk orders?
                            Get in touch with our team.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Content */}
            <section className="pb-16">
                <div className="container-main">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Contact Info */}
                        <div className="lg:col-span-1">
                            <div className="section-box h-full">
                                <h2 className="text-xl font-medium text-panda-text mb-6 tracking-tight">
                                    Get in Touch
                                </h2>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-[#292929] rounded-xl flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-panda-text mb-1">Phone</h3>
                                            <p className="text-panda-muted text-sm">{contactInfo.phone}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-[#292929] rounded-xl flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-panda-text mb-1">Email</h3>
                                            <p className="text-panda-muted text-sm">{contactInfo.email}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-[#292929] rounded-xl flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-medium text-panda-text mb-1">Location</h3>
                                            <p className="text-panda-muted text-sm">{contactInfo.address}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Inquiry Types */}
                                <div className="mt-10 p-6 bg-[#292929]/5 rounded-2xl">
                                    <h3 className="font-medium text-panda-text mb-3">We Help With:</h3>
                                    <ul className="space-y-2">
                                        {['Wholesale inquiries', 'Bulk orders', 'Dealer partnerships', 'OEM / Private labeling', 'Product specifications'].map((item) => (
                                            <li key={item} className="flex items-center gap-2 text-sm text-panda-muted">
                                                <svg className="w-4 h-4 text-[#292929]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="section-box">
                                <h2 className="text-xl font-medium text-panda-text mb-6 tracking-tight">
                                    Send Us a Message
                                </h2>

                                <form
                                    name="contact"
                                    method="POST"
                                    data-netlify="true"
                                    netlify-honeypot="bot-field"
                                    onSubmit={handleSubmit}
                                    className="space-y-5"
                                >
                                    <input type="hidden" name="form-name" value="contact" />
                                    <div className="hidden">
                                        <input name="bot-field" />
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-panda-text mb-2">
                                                Your Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-[#292929]/20 bg-transparent focus:border-[#292929] focus:ring-2 focus:ring-[#292929]/10 outline-none transition-all text-sm"
                                                placeholder="Enter your name"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="company" className="block text-sm font-medium text-panda-text mb-2">
                                                Company Name
                                            </label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-[#292929]/20 bg-transparent focus:border-[#292929] focus:ring-2 focus:ring-[#292929]/10 outline-none transition-all text-sm"
                                                placeholder="Your company name"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-panda-text mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-[#292929]/20 bg-transparent focus:border-[#292929] focus:ring-2 focus:ring-[#292929]/10 outline-none transition-all text-sm"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-panda-text mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl border border-[#292929]/20 bg-transparent focus:border-[#292929] focus:ring-2 focus:ring-[#292929]/10 outline-none transition-all text-sm"
                                                placeholder="+92 XXX XXXXXXX"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="inquiryType" className="block text-sm font-medium text-panda-text mb-2">
                                            Inquiry Type *
                                        </label>
                                        <select
                                            id="inquiryType"
                                            name="inquiryType"
                                            required
                                            value={formData.inquiryType}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-[#292929]/20 bg-transparent focus:border-[#292929] focus:ring-2 focus:ring-[#292929]/10 outline-none transition-all text-sm"
                                        >
                                            <option value="">Select inquiry type</option>
                                            <option value="wholesale">Wholesale Inquiry</option>
                                            <option value="bulk">Bulk Order</option>
                                            <option value="dealer">Dealer Partnership</option>
                                            <option value="oem">OEM / Private Labeling</option>
                                            <option value="specs">Product Specifications</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-panda-text mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-[#292929]/20 bg-transparent focus:border-[#292929] focus:ring-2 focus:ring-[#292929]/10 outline-none transition-all text-sm resize-none"
                                            placeholder="Tell us about your requirements..."
                                        />
                                    </div>

                                    <button type="submit" className="w-full btn-dark justify-center">
                                        Send Inquiry
                                        <svg className="w-4 h-4 btn-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
