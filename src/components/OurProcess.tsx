"use client";

import { motion } from "framer-motion";
import { MessageSquare, PenTool, HardHat, CheckCircle } from "lucide-react";

const steps = [
    {
        icon: <MessageSquare size={32} />,
        title: "1. Consultation",
        description: "We meet to discuss your vision, budget, and timeline. No commitment required."
    },
    {
        icon: <PenTool size={32} />,
        title: "2. Design & Plan",
        description: "We create detailed plans and provide a transparent estimate for approval."
    },
    {
        icon: <HardHat size={32} />,
        title: "3. Construction",
        description: "Our team gets to work, keeping you updated every step of the way."
    },
    {
        icon: <CheckCircle size={32} />,
        title: "4. Final Walkthrough",
        description: "We review the completed project together to ensure your total satisfaction."
    }
];

export default function OurProcess() {
    return (
        <section className="process-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-header"
                >
                    <span className="section-label">How We Work</span>
                    <h2>Our Simple 4-Step Process</h2>
                    <p>
                        From the first handshake to the final nail, we make the construction journey clear and stress-free.
                    </p>
                </motion.div>

                <div className="process-steps-container">
                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="step-card"
                            >
                                <div className="step-icon">
                                    {step.icon}
                                </div>
                                <h3>{step.title}</h3>
                                <p>
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
