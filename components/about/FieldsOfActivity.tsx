"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Package,
  Wrench,
  Gauge,
  Construction,
  Factory,
  Users,
  Truck,
  Settings,
  ShieldCheck,
} from "lucide-react";

const fieldsOfActivity = [
  {
    icon: Building2,
    title: "Oil & Gas Construction",
    description: "Comprehensive construction solutions for the energy sector",
  },
  {
    icon: Package,
    title: "Trading",
    description: "Retail and wholesale trading of industrial products",
  },
  {
    icon: Wrench,
    title: "Fabrication Services",
    description: "Custom fabrication to meet specific project requirements",
  },
  {
    icon: Gauge,
    title: "Testing & Calibration",
    description: "Precision testing and calibration services",
  },
  {
    icon: Construction,
    title: "Scaffolding Services",
    description: "Safe and reliable scaffolding solutions",
  },
  {
    icon: Factory,
    title: "Galvanizing Plant Operations",
    description: "Industrial galvanizing for corrosion protection",
  },
  {
    icon: Users,
    title: "Technical Manpower Supply",
    description: "Skilled professionals for specialized operations",
  },
];

const services = [
  {
    icon: Truck,
    title: "Delivery",
    description:
      "Efficient logistics with our dedicated fleet of trucks and trailers",
  },
  {
    icon: Settings,
    title: "Technical Expertise",
    description:
      "Skilled technicians with deep product knowledge and compliance with client specifications",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance & Testing",
    description:
      "On-site and off-site support to ensure operational integrity and safety",
  },
];

export function FieldsOfActivity() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Fields of Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            Fields of Activity
          </div>
          <h2 className="font-display mb-6">
            Our Areas of{" "}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            We operate across multiple sectors within the oil and gas industry,
            providing comprehensive solutions tailored to each field.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {fieldsOfActivity.map((field, index) => {
            const Icon = field.icon;
            return (
              <motion.div
                key={field.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 border border-neutral-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-brand flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{field.title}</h3>
                <p className="text-sm text-neutral-600">{field.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Our Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-secondary-100 text-secondary-700 text-sm font-medium mb-4">
            Our Services
          </div>
          <h2 className="font-display mb-6">
            How We{" "}
            <span className="gradient-text">Support You</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-8 text-white relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-white/80 leading-relaxed">
                    {service.description}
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
