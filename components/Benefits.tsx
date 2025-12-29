"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Target, Clock, Users } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: 48,
    suffix: "%",
    label: "Higher Engagement",
    description: "vs. traditional instruction",
    color: "primary",
  },
  {
    icon: Target,
    value: 89,
    suffix: "%",
    label: "Performance Boost",
    description: "in gamified assessments",
    color: "secondary",
  },
  {
    icon: Users,
    value: 40,
    suffix: "%",
    label: "Better Retention",
    description: "reduced dropout rates",
    color: "accent",
  },
  {
    icon: Clock,
    value: 10,
    suffix: "+ hrs",
    label: "Time Saved Weekly",
    description: "on lesson preparation",
    color: "primary",
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-secondary/5 to-accent/5" />
        <div className="floating-shape w-[600px] h-[600px] bg-primary/10 -top-40 left-1/4 animate-float" />
        <div className="floating-shape w-[400px] h-[400px] bg-accent/10 bottom-0 right-1/4 animate-float-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
              Proven Results
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-heading mb-6"
          >
            Results That Speak
            <br />
            <span className="gradient-text">For Themselves</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="section-subheading"
          >
            Backed by research and validated by our early adopters.
            These aren&apos;t promises—they&apos;re proven outcomes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="card text-center group"
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-${stat.color}/10 mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}`} />
              </div>

              {/* Value */}
              <div className={`text-5xl md:text-6xl font-heading font-bold text-${stat.color} mb-2`}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <h3 className="text-lg font-semibold text-white mb-1">
                {stat.label}
              </h3>
              <p className="text-sm text-gray-400">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Research Citation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="card-highlight max-w-3xl mx-auto">
            <p className="text-gray-300 text-lg italic mb-4">
              &quot;Game-based learning implementations can increase engagement by up to 60% 
              and retention by ~40% compared to traditional instruction.&quot;
            </p>
            <p className="text-sm text-gray-500">
              — Meta-analysis on Gamification in Education, 2023-2024
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

