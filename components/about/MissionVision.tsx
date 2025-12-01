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
              <ul className="text-neutral-600 leading-relaxed space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Exceed customer expectations in quality, delivery, and service</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Build long-term partnerships based on trust and mutual growth</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Embrace innovation and emerging technologies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Promote environmental responsibility and workplace safety</span>
                </li>
              </ul>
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
              <p className="text-neutral-600 leading-relaxed">
                To be the preferred supplier and service provider in Kuwait's
                oil and gas industry—delivering excellence, innovation, and
                value to all our clients and partners.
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
                  Venture Oilfield Solutions W.L.L. is a premier retail and
                  wholesale trading company based in Kuwait, specializing in the
                  supply of high-quality industrial products and services for
                  the oil and gas sector.
                </p>
                <p className="text-white/90 leading-relaxed">
                  With years of proven expertise, we are committed to delivering
                  reliable solutions that meet the rigorous demands of our
                  clients across construction, fabrication, instrumentation, and
                  safety.
                </p>
              </div>
              <div>
                <p className="text-white/90 leading-relaxed mb-4">
                  Today, we offer an extensive range of products and services,
                  from drilling equipment to safety solutions, backed by a team
                  of skilled technicians with deep product knowledge and
                  compliance with client specifications.
                </p>
                <p className="text-white/90 leading-relaxed">
                  Our dedicated fleet of trucks and trailers ensures efficient
                  logistics, while our maintenance and testing services provide
                  on-site and off-site support for operational integrity and
                  safety.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
