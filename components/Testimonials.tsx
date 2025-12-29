"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Unified Platform transformed how we deliver STEM education. Our student engagement scores jumped 65% in the first semester. The AI lesson planner alone saves our teachers 8+ hours per week.",
    author: "Dr. Sarah Al-Rashid",
    role: "Director of Innovation",
    organization: "KAUST Schools",
    avatar: "SA",
    rating: 5,
  },
  {
    quote:
      "We needed a scalable solution for our national digital learning initiative. The gamification templates work across all age groups, and the behavioral analytics give us insights we never had before.",
    author: "Mohammed Al-Faisal",
    role: "Deputy Minister",
    organization: "Ministry of Education",
    avatar: "MF",
    rating: 5,
  },
  {
    quote:
      "As a small academy owner, I couldn't afford custom game development. Now I have access to the same engagement tools as major institutions. My retention rate improved by 40% in just 3 months.",
    author: "Fatima Hassan",
    role: "Founder & Lead Instructor",
    organization: "Future Chess Academy",
    avatar: "FH",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="floating-shape w-[500px] h-[500px] bg-secondary/10 top-0 right-1/4 animate-float-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
              Testimonials
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-heading mb-6"
          >
            Trusted by
            <br />
            <span className="gradient-text">Education Leaders</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="section-subheading"
          >
            See what school owners, ministry officials, and academy leaders 
            are saying about Unified Platform.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="card group relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-lg">
                <Quote className="w-5 h-5 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4 pt-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 leading-relaxed mb-6 italic">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <p className="text-xs text-primary">{testimonial.organization}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          <div className="text-center">
            <div className="text-3xl font-heading font-bold gradient-text">$20K+</div>
            <p className="text-sm text-gray-400">Signed in First 3 Months</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-heading font-bold gradient-text">175+</div>
            <p className="text-sm text-gray-400">Organizations Contacted</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-heading font-bold gradient-text">10+</div>
            <p className="text-sm text-gray-400">Active Pilot Programs</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

