"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

const navigation = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Products & Services", href: "/products" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Pipe Fittings", href: "/products#pipe-fittings" },
    { name: "Valves", href: "/products#valves" },
    { name: "Electrical Products", href: "/products#electrical" },
    { name: "Oil Field Items", href: "/products#oilfield" },
    { name: "Instrumentation", href: "/products#instrumentation" },
    { name: "Safety Products", href: "/products#safety" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Main footer content */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company info */}
          <div className="lg:col-span-1">
            <div className="relative h-16 w-16 mb-6">
              <Image
                src="/logo.png"
                alt="Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L."
                fill
                className="object-contain"
                title="Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L."
              />
            </div>
            <h3 className="font-display font-bold text-lg mb-4">
              Venture Oilfield Solutions
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Leading retail and wholesale trading company in Kuwait specializing in oil and gas equipment, supplies, and solutions.
            </p>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-primary-500 transition-colors text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary-500 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-primary-500 transition-colors text-sm flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary-500 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact Us</h4>
            <a
              href="mailto:sales@ventureoilfield.com"
              className="flex items-start gap-3 text-neutral-400 hover:text-primary-500 transition-colors text-sm group"
            >
              <Mail className="h-5 w-5 mt-0.5 flex-shrink-0 group-hover:text-primary-500" />
              <span>sales@ventureoilfield.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-400 text-sm text-center md:text-left">
              &copy; {currentYear} Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link
                href="/privacy"
                className="text-neutral-400 hover:text-primary-500 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-neutral-400 hover:text-primary-500 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative gradient line */}
      <div className="h-1 bg-gradient-brand" />
    </footer>
  );
}
