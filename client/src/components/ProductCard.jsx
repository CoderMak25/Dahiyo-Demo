import { motion } from 'framer-motion';

function ProductCard({ product, index }) {
    return (
        <motion.div
            className="glass-card p-6 group cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
            whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 }
            }}
        >
            {/* Product Image */}
            <div className="relative mb-6 overflow-hidden rounded-xl bg-gradient-to-br from-dahiyo-cream to-white p-4">
                <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-contain mx-auto"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.4 }}
                />

                {/* Rating Badge */}
                <div className="absolute top-2 right-2 bg-dahiyo-orange text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {product.rating}
                </div>
            </div>

            {/* Product Info */}
            <div className="text-center">
                <h3 className="font-poppins font-bold text-xl text-dahiyo-dark mb-2 group-hover:text-dahiyo-orange transition-colors">
                    {product.name}
                </h3>
                <p className="text-dahiyo-dark/70 text-sm mb-4 font-inter line-clamp-2">
                    {product.description}
                </p>

                {/* Features Tags */}
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {product.features.slice(0, 2).map((feature, idx) => (
                        <span
                            key={idx}
                            className="text-xs bg-dahiyo-cream text-dahiyo-orange px-3 py-1 rounded-full font-medium"
                        >
                            {feature}
                        </span>
                    ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-dahiyo-cream">
                    <span className="font-poppins font-bold text-2xl text-dahiyo-orange">
                        {product.price}
                    </span>
                    <motion.button
                        className="bg-dahiyo-orange text-white px-6 py-2 rounded-full font-semibold text-sm
                       hover:bg-dahiyo-orange-dark transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Add to Cart
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}

export default ProductCard;
