'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Users, BarChart3, Zap, Shield, Globe } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Rich Content Library',
    description: 'Create comprehensive courses with videos, PDFs, quizzes, and interactive content.',
  },
  {
    icon: Users,
    title: 'Collaboration Tools',
    description: 'Foster student engagement with discussion forums, group projects, and peer reviews.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Track performance metrics and identify students who need additional support.',
  },
  {
    icon: Zap,
    title: 'Instant Grading',
    description: 'Automated exam grading and instant feedback for multiple choice and short answer questions.',
  },
  {
    icon: Shield,
    title: 'Secure & Proctored',
    description: 'Enterprise-grade security with integrated proctoring for reliable exam administration.',
  },
  {
    icon: Globe,
    title: 'Fully Remote Ready',
    description: 'Access courses and take exams from anywhere, anytime with full mobile support.',
  },
]

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features</h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Everything you need to create engaging learning experiences and manage exams efficiently
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card-hover p-8 rounded-2xl group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
