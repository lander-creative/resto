import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { aboutData } from '../constants';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="about" className="py-20 bg-dark-lighter">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
                        {aboutData.title}
                    </h2>
                    <div className="w-24 h-1 bg-gold mx-auto"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                            {aboutData.description}
                        </p>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            {aboutData.mission}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            {aboutData.values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                    className="bg-dark p-4 rounded-lg border border-gold/20 hover:border-gold/50 transition-all"
                                >
                                    <p className="text-gold font-semibold text-center">{value}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop"
                            alt="Restaurant interior"
                            className="rounded-lg shadow-2xl w-full h-96 object-cover"
                        />
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/10 rounded-lg -z-10"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
