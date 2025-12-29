"use client";

import { motion } from "framer-motion";
import { Upload, Wand2, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Content",
    description:
      "Import your curriculum, slides, PDFs, or question banks. Our AI understands your material and learning objectives.",
    color: "primary",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Choose Game Templates",
    description:
      "Select from our library of proven gamification templates. AI suggests the best matches for your goals and adapts questions automatically.",
    color: "secondary",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch & Track",
    description:
      "Students play engaging game sessions while you get real-time insights on engagement, performance, and behavioral metrics.",
    color: "accent",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
              How It Works
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-heading mb-6"
          >
            Get Started in
            <br />
            <span className="gradient-text">Three Simple Steps</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="section-subheading"
          >
            No IT projects. No complex setup. Just a link and a browser.
            Run your first gamified session the same day.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 * index }}
                className="relative"
              >
                {/* Step Card */}
                <div className="card text-center lg:text-left bg-dark/80">
                  {/* Step Number */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${step.color}/10 border-2 border-${step.color}/30 mb-6`}>
                    <step.icon className={`w-8 h-8 text-${step.color}`} />
                  </div>

                  {/* Number Badge */}
                  <div className={`absolute -top-3 -right-3 lg:top-4 lg:right-4 w-10 h-10 rounded-full bg-${step.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-sm">{step.number}</span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - Mobile */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-4 lg:hidden">
                    <ArrowRight className="w-6 h-6 text-primary rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Ready to transform your classroom experience?
          </p>
          <a href="#book-demo" className="btn-primary">
            Start Your Free Pilot
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

