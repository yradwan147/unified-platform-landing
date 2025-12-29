"use client";

import { motion } from "framer-motion";
import { TrendingDown, Users, DollarSign, Clock } from "lucide-react";

const stats = [
  {
    icon: Users,
    stat: "72%",
    label: "of students report low engagement in online learning",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
  },
  {
    icon: TrendingDown,
    stat: "40-80%",
    label: "dropout rates in online courses",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
  },
  {
    icon: DollarSign,
    stat: "$16B+",
    label: "lost annually to student attrition in the US alone",
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
  },
  {
    icon: Clock,
    stat: "10+ hrs",
    label: "per week tutors spend on manual engagement tools",
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
  },
];

export default function Problem() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="floating-shape w-[400px] h-[400px] bg-red-500/10 -top-40 -right-40" />
        <div className="floating-shape w-[300px] h-[300px] bg-orange-500/10 bottom-0 -left-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-6">
              The Problem
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-heading mb-6"
          >
            Traditional Education Is
            <br />
            <span className="text-red-400">Failing to Engage</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="section-subheading"
          >
            Students are stuck in boring, low-engagement formats—even though we know 
            they could perform dramatically better with interactive, gamified approaches.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <motion.div
              key={item.stat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className={`card ${item.bgColor} ${item.borderColor} text-center group`}
            >
              <div className={`inline-flex p-3 rounded-xl ${item.bgColor} mb-4`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div className={`text-4xl md:text-5xl font-heading font-bold ${item.color} mb-3`}>
                {item.stat}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 max-w-2xl mx-auto">
            For schools and academies, a more engaging learning experience isn&apos;t a 
            &quot;nice-to-have&quot;—it&apos;s directly tied to{" "}
            <span className="text-white font-semibold">retention, revenue, and outcomes</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

