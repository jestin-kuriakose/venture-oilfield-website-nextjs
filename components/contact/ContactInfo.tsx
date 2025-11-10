"use client";

import { motion } from "framer-motion";
import { Mail, Clock } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    details: "sales@ventureoilfield.com",
    href: "mailto:sales@ventureoilfield.com",
    description: "Send us an email anytime",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: "Mon - Fri: 8:00 AM - 6:00 PM\nSat: 9:00 AM - 2:00 PM",
    description: "We're here to help",
  },
];

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-3xl font-bold mb-2">Contact Information</h2>
        <p className="text-neutral-600 mb-8">
          Prefer to reach out directly? Here's how you can contact us.
        </p>
      </div>

      <div className="space-y-6">
        {contactDetails.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border border-neutral-200 shadow-md hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-brand flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-neutral-600 mb-2">
                    {item.description}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-primary-600 hover:text-primary-700 font-medium whitespace-pre-line"
                    >
                      {item.details}
                    </a>
                  ) : (
                    <p className="text-neutral-900 font-medium whitespace-pre-line">
                      {item.details}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Why contact us */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 border border-neutral-200">
        <h3 className="font-bold text-xl mb-4">Why Contact Us?</h3>
        <ul className="space-y-3 text-neutral-700">
          <li className="flex items-start gap-2">
            <svg
              className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0"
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
            <span>Expert consultation on product selection</span>
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0"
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
            <span>Custom quotes tailored to your needs</span>
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0"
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
            <span>Fast response within 24 hours</span>
          </li>
          <li className="flex items-start gap-2">
            <svg
              className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0"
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
            <span>Technical support and guidance</span>
          </li>
        </ul>
      </div>
    </motion.div>
  );
}
