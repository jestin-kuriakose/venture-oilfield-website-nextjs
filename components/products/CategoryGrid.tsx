"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { productCategories } from "@/lib/product-categories";
import { ArrowRight } from "lucide-react";

export function CategoryGrid() {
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
            Product Categories
          </div>
          <h2 className="font-display mb-6">
            Explore Our{" "}
            <span className="gradient-text">Product Range</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Comprehensive selection of oil and gas equipment and supplies available in Kuwait.
            Click on any category to view the complete product list.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/products/${category.id}`}
                className="group block h-full"
              >
                <div className="h-full bg-white rounded-2xl border-2 border-neutral-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Product count badge */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-sm font-medium text-neutral-900">
                      {category.products.length} Products
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-neutral-600 leading-relaxed mb-4">
                      {category.description}
                    </p>

                    {/* View products link */}
                    <div className="flex items-center gap-2 text-primary-600 font-medium group-hover:gap-3 transition-all">
                      <span>View Products</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-12"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Can't Find What You're Looking For?
          </h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            We have an extensive inventory beyond what's listed. Contact us with your specific requirements.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-brand text-white rounded-lg font-medium hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
