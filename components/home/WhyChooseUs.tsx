"use client";

import { motion } from "framer-motion";
import { Award, Clock, Users, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description:
      "All our products meet the highest industry standards and certifications, ensuring reliability and safety in every operation.",
  },
  {
    icon: Users,
    title: "Expert Support",
    description:
      "Our experienced team provides comprehensive technical support and consultation to help you make the right choices.",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description:
      "Efficient logistics and inventory management ensure quick turnaround times for all your equipment needs.",
  },
  {
    icon: TrendingUp,
    title: "Competitive Pricing",
    description:
      "We offer the best value for your investment without compromising on quality or service excellence.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6">
              Why Choose Us
            </div>
            <h2 className="font-display mb-6">
              Your Trusted Partner in{" "}
              <span className="gradient-text">Oilfield Solutions</span>
            </h2>
            <p className="text-lg text-neutral-300 leading-relaxed mb-8">
              With years of experience in the oil and gas industry, we understand
              the unique challenges you face. Our commitment to excellence and
              customer satisfaction sets us apart.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-4xl font-bold gradient-text mb-2">15+</div>
                <div className="text-neutral-300 text-sm">Years Experience</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                <div className="text-neutral-300 text-sm">Happy Clients</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-4xl font-bold gradient-text mb-2">99%</div>
                <div className="text-neutral-300 text-sm">Satisfaction Rate</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
                <div className="text-neutral-300 text-sm">Customer Support</div>
              </div>
            </div>
          </motion.div>

          {/* Right content - Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-gradient-brand flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-neutral-300 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
