"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products & Services", href: "/products" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top bar with contact info */}
      <div className="hidden lg:block bg-gradient-brand text-white">
        <div className="container-custom">
          <div className="flex items-center justify-between py-3 text-sm">
            <div className="flex items-center gap-6">
              <a
                href="mailto:sales@ventureoilfield.com"
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <Mail className="h-4 w-4" />
                <span>sales@ventureoilfield.com</span>
              </a>
            </div>
            <div className="text-xs font-medium">
              Your Trusted Partner in the Energy Sector
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white"
        )}
      >
        <nav className="container-custom">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative h-14 w-14">
                <Image
                  src="/logo.png"
                  alt="Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L."
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                  priority
                  title="Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L."
                />
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-base text-neutral-900 leading-tight">
                  Venture Oilfield Solutions
                </div>
                <div className="text-xs text-neutral-600 font-medium">
                  Retail & Wholesale Trading - Kuwait
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="relative px-4 py-2 group"
                  >
                    <span
                      className={cn(
                        "text-sm font-medium transition-colors",
                        isActive
                          ? "text-primary-600"
                          : "text-neutral-700 hover:text-primary-600"
                      )}
                    >
                      {item.name}
                    </span>
                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-brand"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {/* Hover effect */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-neutral-900" />
              ) : (
                <Menu className="h-6 w-6 text-neutral-900" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-neutral-200 bg-white"
            >
              <div className="container-custom py-4 space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "block px-4 py-3 rounded-lg font-medium transition-all",
                        isActive
                          ? "bg-gradient-brand text-white"
                          : "text-neutral-700 hover:bg-neutral-100"
                      )}
                    >
                      {item.name}
                    </Link>
                  );
                })}
                {/* Mobile contact info */}
                <div className="pt-4 border-t border-neutral-200 mt-4">
                  <a
                    href="mailto:sales@ventureoilfield.com"
                    className="flex items-center gap-2 px-4 py-3 text-neutral-700 hover:text-primary-600 transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                    <span className="text-sm">sales@ventureoilfield.com</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
