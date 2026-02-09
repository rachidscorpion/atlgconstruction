"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, Award, Hammer } from "lucide-react";

const features = [
    // {
    //     icon: <ShieldCheck size={48} />,
    //     title: "Licensed & Insured",
    //     description: "Rest easy knowing your project is fully protected and compliant with all local regulations."
    // },
    {
        icon: <Clock size={48} />,
        title: "On-Time Completion",
        description: "We respect your time. Our efficient project management ensures we meet deadlines comfortably."
    },
    {
        icon: <Award size={48} />,
        title: "Quality Guaranteed",
        description: "We don't cut corners. Our craftsmanship is backed by a satisfaction guarantee on every build."
    },
    // {
    //     icon: <Hammer size={48} />,
    //     title: "20+ Years Experience",
    //     description: "Decades of hands-on experience mean we've seen it all and know how to solve any construction challenge."
    // }
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function WhyChooseUs() {
    return (
        <section className="why-choose-us-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <h2>Why Choose ATL Great Construction?</h2>
                    <p>
                        Building trust is just as important as building structures. Here is why homeowners choose us for their projects.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="features-grid"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="feature-card"
                        >
                            <div className="feature-icon">
                                {feature.icon}
                            </div>
                            <h3>{feature.title}</h3>
                            <p className="feature-description">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
