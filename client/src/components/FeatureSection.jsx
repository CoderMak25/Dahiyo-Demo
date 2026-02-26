import { motion } from 'framer-motion';

const features = [
    {
        title: 'Real Fruit Extracts',
        description: 'We use only the freshest fruits to create our vibrant flavors. No artificial colors or flavoring - just pure, natural goodness.',
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        color: 'from-strawberry/20 to-strawberry/5',
        iconColor: 'text-strawberry'
    },
    {
        title: 'Probiotic Goodness',
        description: 'Every serving is packed with live and active cultures that support digestive health. Indulge guilt-free!',
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        color: 'from-dahiyo-orange/20 to-dahiyo-orange/5',
        iconColor: 'text-dahiyo-orange'
    },
    {
        title: 'Low Fat Options',
        description: 'Enjoy the creamy taste without the calories. Our low-fat options are perfect for health-conscious dessert lovers.',
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        color: 'from-green-500/20 to-green-500/5',
        iconColor: 'text-green-500'
    }
];

function FeatureSection() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dahiyo-cream overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block px-4 py-2 bg-dahiyo-orange/10 rounded-full text-dahiyo-orange text-sm font-semibold mb-4">
                        Why Choose Dahiyo?
                    </span>
                    <h2 className="heading-lg text-dahiyo-dark mb-4">
                        The <span className="text-dahiyo-orange">Dahiyo</span> Difference
                    </h2>
                    <p className="text-dahiyo-dark/70 text-lg max-w-2xl mx-auto font-inter">
                        We believe in serving happiness in every cup. Here&apos;s what makes us special.
                    </p>
                </motion.div>

                {/* Feature Cards - Alternating Layout */}
                <div className="space-y-16 md:space-y-24">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                } items-center gap-8 md:gap-16`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                        >
                            {/* Image/Icon Side */}
                            <div className="flex-1 w-full">
                                <motion.div
                                    className={`relative p-12 rounded-3xl bg-gradient-to-br ${feature.color} overflow-hidden`}
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Background Pattern */}
                                    <div className="absolute inset-0 opacity-30">
                                        <div className="absolute top-4 left-4 w-20 h-20 border-4 border-current rounded-full" />
                                        <div className="absolute bottom-8 right-8 w-32 h-32 border-4 border-current rounded-full" />
                                        <div className="absolute top-1/2 left-1/2 w-16 h-16 border-4 border-current rounded-full transform -translate-x-1/2 -translate-y-1/2" />
                                    </div>

                                    {/* Icon */}
                                    <div className="relative z-10 flex justify-center">
                                        <motion.div
                                            className={`${feature.iconColor} p-6 bg-white rounded-2xl shadow-xl`}
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.8 }}
                                        >
                                            {feature.icon}
                                        </motion.div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Text Side */}
                            <div className="flex-1 text-center md:text-left">
                                <motion.span
                                    className="inline-block w-12 h-1 bg-dahiyo-orange rounded-full mb-4"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: 48 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                />
                                <h3 className="heading-md text-dahiyo-dark mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-dahiyo-dark/70 text-lg font-inter leading-relaxed mb-6">
                                    {feature.description}
                                </p>
                                <motion.button
                                    className="inline-flex items-center gap-2 text-dahiyo-orange font-semibold hover:gap-4 transition-all"
                                    whileHover={{ x: 5 }}
                                >
                                    Learn More
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    className="mt-20 text-center p-12 rounded-3xl bg-gradient-to-r from-dahiyo-orange to-dahiyo-orange-dark relative overflow-hidden"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full transform translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full transform -translate-x-1/2 translate-y-1/2" />

                    <div className="relative z-10">
                        <h3 className="heading-md text-white mb-4">
                            Ready to experience the difference?
                        </h3>
                        <p className="text-white/80 mb-8 font-inter max-w-xl mx-auto">
                            Visit our store or order online for the freshest frozen yogurt experience.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.button
                                className="bg-white text-dahiyo-orange font-bold py-4 px-8 rounded-full hover:shadow-lg transition-shadow"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Find a Store
                            </motion.button>
                            <motion.button
                                className="border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white/10 transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Order Online
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default FeatureSection;
