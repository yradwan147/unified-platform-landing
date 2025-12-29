"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Shield, Headphones, Zap } from "lucide-react";

const trustBadges = [
  { icon: Calendar, text: "6-8 Week Pilot" },
  { icon: Shield, text: "No Long-term Commitment" },
  { icon: Headphones, text: "White-Glove Onboarding" },
  { icon: Zap, text: "Go Live Same Day" },
];

export default function CTA() {
  return (
    <section id="book-demo" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-secondary/10" />
        <div className="floating-shape w-[600px] h-[600px] bg-primary/20 -bottom-40 -left-40 animate-float" />
        <div className="floating-shape w-[500px] h-[500px] bg-secondary/20 -top-40 -right-40 animate-float-slow" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-2xl" />
          
          <div className="relative card-highlight p-8 md:p-12 lg:p-16 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm text-gray-300">Limited Pilot Spots Available</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Ready to Transform
              <br />
              <span className="gradient-text">Your Classroom?</span>
            </h2>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Schedule a personalized demo and see how Unified Platform can 
              revolutionize engagement at your institution.
            </p>

            {/* CTA Button */}
            <motion.a
              href="mailto:hello@unifiedplatform.io?subject=Demo%20Request"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary text-lg py-5 px-10 inline-flex group"
            >
              Book Your Free Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            {/* Alternative Contact */}
            <p className="text-gray-500 text-sm mt-6">
              Or email us directly at{" "}
              <a href="mailto:hello@unifiedplatform.io" className="text-primary hover:underline">
                hello@unifiedplatform.io
              </a>
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-12 pt-8 border-t border-white/10">
              {trustBadges.map((badge) => (
                <div key={badge.text} className="flex items-center gap-2 text-gray-400">
                  <badge.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          No credit card required. Pilot fee credited toward your first subscription.
        </motion.p>
      </div>
    </section>
  );
}

