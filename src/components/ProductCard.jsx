function ProductCard({ product, variant = 'default' }) {
    const isPrimary = variant === 'primary'

    return (
        <div className={`card ${isPrimary ? 'border-2 border-panda-primary' : ''}`}>
            {/* Image Placeholder */}
            <div className={`rounded-xl mb-4 flex items-center justify-center ${isPrimary ? 'bg-gradient-to-br from-panda-primary/10 to-panda-primary/5 h-48' : 'bg-gray-100 h-40'
                }`}>
                <div className="text-center">
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${isPrimary ? 'bg-panda-primary/20' : 'bg-gray-200'
                        }`}>
                        <svg className={`w-8 h-8 ${isPrimary ? 'text-panda-primary' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Product Image</p>
                </div>
            </div>

            {/* Content */}
            <div>
                {isPrimary && (
                    <span className="inline-block bg-panda-secondary/10 text-panda-secondary text-xs font-medium px-2 py-1 rounded-lg mb-2">
                        Primary Product
                    </span>
                )}
                <h3 className="text-lg font-semibold text-panda-text mb-2 leading-tight">
                    {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                </p>

                {/* Quick Specs */}
                <div className="space-y-2">
                    {product.packagingSizes && (
                        <div className="flex flex-wrap gap-1.5">
                            {product.packagingSizes.map((size) => (
                                <span key={size} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                                    {size}
                                </span>
                            ))}
                        </div>
                    )}
                    {product.certifications && (
                        <div className="flex items-center gap-1.5 text-xs text-panda-primary">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                            <span>{product.certifications.join(' • ')}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductCard
