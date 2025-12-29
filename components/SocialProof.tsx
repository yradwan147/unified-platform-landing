"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "KAUST Schools", width: 120 },
  { name: "NEOM", width: 100 },
  { name: "Ministry of Education", width: 140 },
  { name: "EduTech Arabia", width: 130 },
  { name: "Future Academy", width: 120 },
];

export default function SocialProof() {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-gray-400 text-sm uppercase tracking-widest">
            Trusted by Leading Educational Institutions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group"
            >
              {/* Placeholder logo - in production, replace with actual logos */}
              <div 
                className="h-12 flex items-center justify-center px-6 py-3 
                           bg-white/5 rounded-lg border border-white/10
                           group-hover:bg-white/10 group-hover:border-white/20 
                           transition-all duration-300"
                style={{ minWidth: partner.width }}
              >
                <span className="text-gray-400 group-hover:text-gray-300 font-medium text-sm whitespace-nowrap transition-colors">
                  {partner.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm">
            Join <span className="text-primary font-semibold">175+</span> organizations already transforming education
          </p>
        </motion.div>
      </div>
    </section>
  );
}

