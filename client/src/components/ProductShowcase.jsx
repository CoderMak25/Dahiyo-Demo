import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const API_URL = 'http://localhost:5000/api/products';

// Fallback products if API is unavailable
const fallbackProducts = [
    {
        _id: '1',
        name: 'Classic Tart',
        price: '₹89',
        rating: 4.8,
        image: '/products/classic-tart.png',
        description: 'Pure white, tangy, and refreshing. Our signature classic frozen yogurt made with premium fresh milk.',
        features: ['100% Vegetarian', 'No Preservatives', 'Fresh Milk', 'Low Fat']
    },
    {
        _id: '2',
        name: 'Strawberry Swirl',
        price: '₹129',
        rating: 4.9,
        image: '/products/strawberry-swirl.png',
        description: 'Topped with fresh strawberries and sweet strawberry syrup. A fruity delight for strawberry lovers.',
        features: ['Real Fruit Extracts', '100% Vegetarian', 'Fresh Strawberries', 'Probiotic Rich']
    },
    {
        _id: '3',
        name: 'Chocolate Truffle',
        price: '₹149',
        rating: 5.0,
        image: '/products/chocolate-truffle.png',
        description: 'Rich dark chocolate hard-shell topping with chocolate truffle chunks. For the ultimate chocolate experience.',
        features: ['Premium Belgian Chocolate', '100% Vegetarian', 'No Preservatives', 'Indulgent']
    }
];

function ProductShowcase() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }
                const data = await response.json();
                setProducts(data.length > 0 ? data : fallbackProducts);
            } catch (err) {
                console.warn('API unavailable, using fallback products:', err.message);
                setProducts(fallbackProducts);
                setError(null); // Don't show error, just use fallback
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-dahiyo-orange via-dahiyo-orange to-dahiyo-orange-dark">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold mb-4">
                        Our Premium Selection
                    </span>
                    <h2 className="heading-lg text-white mb-4">
                        Signature Flavors
                    </h2>
                    <p className="text-white/80 text-lg max-w-2xl mx-auto font-inter">
                        Handcrafted with love using the finest ingredients.
                        Every swirl is a journey of taste and wellness.
                    </p>
                </motion.div>

                {/* Features Strip */}
                <motion.div
                    className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {['100% Veg', 'No Preservatives', 'Fresh Milk', 'Probiotic Rich'].map((feature, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
                        >
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-white font-medium text-sm">{feature}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Products Grid */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4" />
                            <p className="text-white font-medium">Loading delicious flavors...</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product, index) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                index={index}
                            />
                        ))}
                    </div>
                )}

                {/* CTA Section */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p className="text-white/80 mb-4 font-inter">
                        Can&apos;t decide? Try our Flavor Flight!
                    </p>
                    <motion.button
                        className="btn-secondary inline-flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Full Menu
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}

export default ProductShowcase;
