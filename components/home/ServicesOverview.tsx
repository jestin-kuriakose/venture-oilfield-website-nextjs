"use client";

import { motion } from "framer-motion";
import { Package, Shield, Gauge, Zap, Droplet, Settings } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { productCategories } from "@/lib/product-categories";

const iconMap: Record<string, any> = {
  "pipe-fittings": Package,
  valves: Droplet,
  electrical: Zap,
  oilfield: Settings,
  instrumentation: Gauge,
  safety: Shield,
};

const colorMap: Record<string, string> = {
  "pipe-fittings": "from-blue-500 to-cyan-500",
  valves: "from-orange-500 to-red-500",
  electrical: "from-yellow-500 to-orange-500",
  oilfield: "from-indigo-500 to-purple-500",
  instrumentation: "from-purple-500 to-pink-500",
  safety: "from-green-500 to-emerald-500",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function ServicesOverview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            Our Services
          </div>
          <h2 className="font-display mb-6">
            Comprehensive Solutions for the{" "}
            <span className="gradient-text">Energy Sector</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            We provide a complete range of high-quality equipment and supplies
            tailored to meet the demanding needs of oil and gas operations in Kuwait.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {productCategories.map((category, index) => {
            const Icon = iconMap[category.id];
            const color = colorMap[category.id];
            return (
              <motion.div key={category.id} variants={itemVariants}>
                <Link href={`/products/${category.id}`} className="block group h-full">
                  <div className="h-full bg-white rounded-xl border-2 border-neutral-200 hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent" />

                      {/* Icon overlay */}
                      <div className="absolute top-4 left-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      {/* Product count */}
                      <div className="absolute bottom-4 left-4 text-white">
                        <div className="text-2xl font-bold">{category.products.length}</div>
                        <div className="text-sm opacity-90">Products</div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-neutral-600 leading-relaxed text-sm">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium group"
          >
            View All Products & Services
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
