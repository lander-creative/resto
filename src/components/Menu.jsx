import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { menuItems } from '../constants';

const Menu = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <section id="menu" className="py-20 bg-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
                        Our Menu
                    </h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-4"></div>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Discover our carefully curated selection of exquisite dishes
                    </p>
                </motion.div>

                <motion.div
                    ref={ref}
                    variants={container}
                    initial="hidden"
                    animate={isInView ? 'show' : 'hidden'}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                    {menuItems.map((menuItem) => (
                        <motion.div
                            key={menuItem.id}
                            variants={item}
                            className="bg-dark-lighter rounded-lg overflow-hidden border border-dark-light hover:border-gold/50 transition-all duration-300 group cursor-pointer"
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden h-48">
                                <img
                                    src={menuItem.image}
                                    alt={menuItem.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-gold text-dark px-3 py-1 rounded-full font-bold text-sm">
                                    {menuItem.price}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-gold transition-colors">
                                    {menuItem.name}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {menuItem.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Menu;
