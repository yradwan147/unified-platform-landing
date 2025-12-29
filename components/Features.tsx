"use client";

import { motion } from "framer-motion";
import { 
  Brain, 
  Gamepad2, 
  BarChart3, 
  MessageCircleQuestion,
  Sparkles,
  Users,
  Clock,
  Target,
  BookOpen,
  Lightbulb,
  TrendingUp,
  Shield
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Lesson Planner",
    description:
      "Generate interactive, story-driven lesson plans in seconds. Our AI creates engaging ice breakers, activities, and recaps tailored to any topic.",
    highlights: [
      { icon: BookOpen, text: "Story-driven narratives" },
      { icon: Sparkles, text: "Auto-generated activities" },
      { icon: Clock, text: "Minutes, not hours" },
    ],
    gradient: "from-primary to-secondary",
    bgGradient: "from-primary/10 to-secondary/10",
  },
  {
    icon: Gamepad2,
    title: "Gamification Templates",
    description:
      "Choose from a library of proven game mechanics—PvP battles, team challenges, time-pressure modes, precision games—all adapted to your curriculum.",
    highlights: [
      { icon: Users, text: "Multiplayer modes" },
      { icon: Target, text: "Precision challenges" },
      { icon: Clock, text: "Time-pressure games" },
    ],
    gradient: "from-secondary to-accent",
    bgGradient: "from-secondary/10 to-accent/10",
  },
  {
    icon: BarChart3,
    title: "Behavioral Analytics",
    description:
      "Go beyond right or wrong. Measure teamwork, leadership, reaction speed, efficiency, and more—giving you deeper insights into student potential.",
    highlights: [
      { icon: TrendingUp, text: "Performance trends" },
      { icon: Users, text: "Collaboration metrics" },
      { icon: Target, text: "Skill assessments" },
    ],
    gradient: "from-accent to-primary",
    bgGradient: "from-accent/10 to-primary/10",
  },
  {
    icon: MessageCircleQuestion,
    title: "Socratic AI Tutor",
    description:
      "Our AI doesn't give answers—it asks the right questions. Students develop critical thinking instead of dependency, mitigating cognitive loss from AI.",
    highlights: [
      { icon: Lightbulb, text: "Critical thinking" },
      { icon: Shield, text: "No answer spoon-feeding" },
      { icon: Brain, text: "Deep understanding" },
    ],
    gradient: "from-primary via-secondary to-accent",
    bgGradient: "from-primary/10 via-secondary/10 to-accent/10",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="floating-shape w-[500px] h-[500px] bg-primary/10 top-1/4 -left-60 animate-float-slow" />
        <div className="floating-shape w-[400px] h-[400px] bg-secondary/10 bottom-1/4 -right-40 animate-float-slower" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              Platform Features
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-heading mb-6"
          >
            Everything You Need to
            <br />
            <span className="gradient-text">Gamify Education</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="section-subheading"
          >
            Four powerful pillars that transform any classroom into an engaging, 
            high-performance learning environment.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              <div className={`relative card bg-gradient-to-br ${feature.bgGradient} h-full`}>
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-heading font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-3">
                  {feature.highlights.map((highlight) => (
                    <div
                      key={highlight.text}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
                    >
                      <highlight.icon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-300">{highlight.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

