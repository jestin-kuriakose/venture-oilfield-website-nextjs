"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Shield,
  Users,
  Zap,
  TrendingUp,
  Award,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description:
      "We prioritize our customers' needs and success above all else, building lasting relationships through exceptional service.",
  },
  {
    icon: Shield,
    title: "Quality & Safety",
    description:
      "We never compromise on quality or safety, ensuring every product meets the highest industry standards.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description:
      "We believe in the power of collaboration, working together to achieve extraordinary results.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description:
      "We continuously seek new and better ways to serve our clients and improve industry practices.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description:
      "We are committed to ongoing learning and development, constantly raising our standards.",
  },
  {
    icon: Award,
    title: "Integrity",
    description:
      "We conduct business with honesty, transparency, and ethical practices in every interaction.",
  },
];

export function CoreValues() {
  return (
    <section className="section-padding bg-gradient-to-br from-neutral-50 to-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            Our Values
          </div>
          <h2 className="font-display mb-6">
            The Principles That{" "}
            <span className="gradient-text">Guide Us</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Our core values shape everything we do, from how we serve our
            customers to how we conduct business and interact with our partners.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-transparent"
              >
                {/* Gradient border on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm" />

                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200 group-hover:from-primary-500 group-hover:to-secondary-500 flex items-center justify-center mb-6 transition-all duration-300 shadow-md group-hover:shadow-lg group-hover:scale-110">
                    <Icon className="h-7 w-7 text-neutral-700 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                    {value.title}
                  </h3>

                  <p className="text-neutral-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
