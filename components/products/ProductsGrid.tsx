"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { products, categoryInfo, ProductCategory } from "@/lib/products";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

const categories: ProductCategory[] = [
  "pipe-fittings",
  "valves",
  "electrical",
  "oilfield",
  "instrumentation",
  "safety",
];

export function ProductsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Filters */}
        <div className="mb-12 space-y-6">
          {/* Search bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === "all"
                  ? "bg-gradient-brand text-white shadow-lg scale-105"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-brand text-white shadow-lg scale-105"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {categoryInfo[category].name}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-neutral-600">
            Showing <span className="font-bold text-primary-600">{filteredProducts.length}</span>{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>

        {/* Products grid */}
        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div
              key={selectedCategory + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-brand text-white">
                          {categoryInfo[product.category].name}
                        </span>
                      </div>
                      <CardTitle className="group-hover:text-primary-600 transition-colors">
                        {product.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-neutral-600 leading-relaxed">
                        {product.description}
                      </p>
                      {product.features && product.features.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-sm text-neutral-900 mb-2">
                            Key Features:
                          </h4>
                          <ul className="space-y-1">
                            {product.features.map((feature, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-neutral-600 flex items-start"
                              >
                                <svg
                                  className="w-4 h-4 text-primary-500 mr-2 mt-0.5 flex-shrink-0"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <button className="w-full mt-4 px-4 py-2 rounded-lg bg-neutral-100 hover:bg-gradient-brand hover:text-white font-medium transition-all duration-300 group-hover:shadow-md">
                        Request Quote
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <div className="inline-flex w-16 h-16 rounded-full bg-neutral-100 items-center justify-center mb-4">
                <Filter className="h-8 w-8 text-neutral-400" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                No products found
              </h3>
              <p className="text-neutral-600">
                Try adjusting your filters or search query
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
