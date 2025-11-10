"use client";

import { motion } from "framer-motion";
import { Target, Eye, Lightbulb } from "lucide-react";

export function MissionVision() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-500/10 rounded-full blur-2xl" />
            <div className="relative bg-gradient-to-br from-neutral-50 to-white rounded-2xl p-8 border border-neutral-200 shadow-lg">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 shadow-lg">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                To deliver exceptional oil and gas equipment and solutions that
                empower our clients to operate safely, efficiently, and
                sustainably in the energy sector.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                We are committed to building long-term partnerships through
                reliability, quality, and unwavering customer support.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary-500/10 rounded-full blur-2xl" />
            <div className="relative bg-gradient-to-br from-neutral-50 to-white rounded-2xl p-8 border border-neutral-200 shadow-lg">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-secondary-500 to-secondary-600 flex items-center justify-center mb-6 shadow-lg">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                To be the most trusted and innovative supplier of oilfield
                solutions globally, setting new standards for quality, service,
                and sustainability.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                We envision a future where our solutions drive industry
                advancement while contributing to a more sustainable energy
                landscape.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Company story */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-brand rounded-2xl p-12 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Our Story</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-white/90 leading-relaxed mb-4">
                  Founded with a vision to transform the oil and gas supply
                  industry, Venture Oilfield Solutions has grown from a small
                  trading company to a comprehensive solutions provider serving
                  clients across multiple regions.
                </p>
                <p className="text-white/90 leading-relaxed">
                  Our journey has been driven by our commitment to quality,
                  innovation, and customer satisfaction, earning us the trust of
                  industry leaders worldwide.
                </p>
              </div>
              <div>
                <p className="text-white/90 leading-relaxed mb-4">
                  Today, we offer an extensive range of products and services,
                  from drilling equipment to safety solutions, backed by a team
                  of experienced professionals who understand the unique
                  challenges of the energy sector.
                </p>
                <p className="text-white/90 leading-relaxed">
                  We continue to evolve, embracing new technologies and
                  sustainable practices to meet the changing needs of our clients
                  and the industry.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
