"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle, Users, Briefcase } from "lucide-react";

const certifications = [
  {
    icon: Award,
    title: "Quality Standards",
    description: "Committed to the highest quality management standards",
  },
  {
    icon: CheckCircle,
    title: "Industry Standards",
    description: "All products meet or exceed industry requirements",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Experienced professionals with deep industry knowledge",
  },
  {
    icon: Briefcase,
    title: "Trusted Partner",
    description: "Long-standing relationships with leading manufacturers",
  },
];

export function Certifications() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            Certifications & Partnerships
          </div>
          <h2 className="font-display mb-6">
            Committed to{" "}
            <span className="gradient-text">Excellence</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Our certifications and partnerships demonstrate our commitment to
            quality, safety, and professional excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-gradient-to-br from-neutral-50 to-white rounded-xl p-8 border border-neutral-200 hover:border-primary-300 transition-all duration-300 hover:shadow-lg"
              >
                <div className="inline-flex w-16 h-16 rounded-full bg-gradient-brand items-center justify-center mb-4 shadow-lg">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{cert.title}</h3>
                <p className="text-sm text-neutral-600">{cert.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
