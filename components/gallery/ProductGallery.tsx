"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ProductImage {
  src: string;
  alt: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  images: ProductImage[];
}

const products: Product[] = [
  {
    id: "check-valve",
    name: "Check Valve",
    description:
      "High-quality check valves designed for reliable flow control in oil and gas applications. Engineered for durability and optimal performance in demanding industrial environments.",
    images: [
      { src: "/products/check-valve-1.jpeg", alt: "Check Valve - View 1" },
      { src: "/products/check-valve-2.jpeg", alt: "Check Valve - View 2" },
      { src: "/products/check-valve-3.jpeg", alt: "Check Valve - View 3" },
    ],
  },
  {
    id: "expansion-bellows",
    name: "Custom-made Expansion Bellows",
    description:
      "Precision-engineered custom expansion bellows designed to absorb thermal expansion, vibration, and misalignment in piping systems. Built to exact specifications for maximum reliability.",
    images: [
      {
        src: "/products/Custom-made-Expansion-Bellows.jpeg",
        alt: "Custom-made Expansion Bellows",
      },
    ],
  },
  {
    id: "flange",
    name: "Flange",
    description:
      "Industrial-grade flanges manufactured to international standards. Perfect for creating secure, leak-proof connections in high-pressure pipeline systems.",
    images: [{ src: "/products/flange.jpeg", alt: "Industrial Flange" }],
  },
  {
    id: "tube-fitting",
    name: "Tube Fitting",
    description:
      "Premium tube fittings offering superior sealing performance and easy installation. Available in various sizes and configurations for diverse industrial applications.",
    images: [
      { src: "/products/tube-fitting-1.jpeg", alt: "Tube Fitting - View 1" },
      { src: "/products/tube-fitting-2.jpeg", alt: "Tube Fitting - View 2" },
      { src: "/products/tube-fitting-3.jpeg", alt: "Tube Fitting - View 3" },
      { src: "/products/tube-fitting-4.jpeg", alt: "Tube Fitting - View 4" },
      { src: "/products/tube-fitting-5.jpeg", alt: "Tube Fitting - View 5" },
      { src: "/products/tube-fitting-6.jpeg", alt: "Tube Fitting - View 6" },
      { src: "/products/tube-fitting-7.jpeg", alt: "Tube Fitting - View 7" },
    ],
  },
];

export function ProductGallery() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (product: Product, imageIndex: number = 0) => {
    setSelectedProduct(product);
    setCurrentImageIndex(imageIndex);
  };

  const closeLightbox = () => {
    setSelectedProduct(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProduct) {
      setCurrentImageIndex((prev) =>
        prev === selectedProduct.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProduct) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProduct.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <>
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Products
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Browse through our collection of high-quality industrial products
              designed for the oil and gas industry.
            </p>
          </motion.div>

          <div className="space-y-16">
            {products.map((product, productIndex) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: productIndex * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="p-6 md:p-8 border-b border-neutral-100">
                  <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed max-w-3xl">
                    {product.description}
                  </p>
                </div>

                <div className="p-6 md:p-8">
                  <div
                    className={`grid gap-4 ${
                      product.images.length === 1
                        ? "grid-cols-1 max-w-2xl mx-auto"
                        : product.images.length === 2
                        ? "grid-cols-1 sm:grid-cols-2"
                        : product.images.length === 3
                        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                    }`}
                  >
                    {product.images.map((image, imageIndex) => (
                      <motion.div
                        key={image.src}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group shadow-md"
                        onClick={() => openLightbox(product, imageIndex)}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <p className="text-sm font-medium">Click to enlarge</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white transition-colors z-10"
                aria-label="Close lightbox"
              >
                <X className="h-8 w-8" />
              </button>

              {/* Product title */}
              <div className="text-center mb-4">
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  {selectedProduct.name}
                </h3>
                {selectedProduct.images.length > 1 && (
                  <p className="text-white/60 text-sm mt-1">
                    {currentImageIndex + 1} / {selectedProduct.images.length}
                  </p>
                )}
              </div>

              {/* Image container */}
              <div className="relative flex-1 min-h-0">
                <div className="relative w-full h-[60vh] md:h-[70vh]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImageIndex}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={selectedProduct.images[currentImageIndex].src}
                        alt={selectedProduct.images[currentImageIndex].alt}
                        fill
                        className="object-contain"
                        sizes="(max-width: 1024px) 100vw, 80vw"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation arrows */}
                {selectedProduct.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              {selectedProduct.images.length > 1 && (
                <div className="flex justify-center gap-2 mt-4 overflow-x-auto pb-2">
                  {selectedProduct.images.map((image, index) => (
                    <button
                      key={image.src}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(index);
                      }}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                        index === currentImageIndex
                          ? "ring-2 ring-primary-500 ring-offset-2 ring-offset-black"
                          : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
