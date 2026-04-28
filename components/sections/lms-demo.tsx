'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function LmsDemo() {
  const courses = [
    {
      title: 'React Advanced Patterns',
      progress: 75,
      color: 'from-primary to-blue-500',
      icon: '⚛️',
    },
    {
      title: 'Web Development Fundamentals',
      progress: 45,
      color: 'from-secondary to-purple-500',
      icon: '🌐',
    },
    {
      title: 'Data Science Essentials',
      progress: 60,
      color: 'from-accent to-green-500',
      icon: '📊',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Learning Management Made <span className="gradient-text">Simple</span>
          </h2>
          <p className="text-lg text-foreground/70 mb-8">
            Organize courses, track progress, and engage students with an intuitive interface designed for modern education.
          </p>

          <ul className="space-y-4 mb-8">
            {[
              'Create unlimited courses with rich media content',
              'Auto-organize students by performance levels',
              'Real-time progress tracking and notifications',
              'Integrated discussion forums and Q&A',
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-primary text-xl mt-1">✓</span>
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: Animated Cards */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {courses.map((course, index) => (
            <motion.div
              key={index}
              className="glass-card-hover p-6 rounded-xl"
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 3, delay: index * 0.2, repeat: Infinity }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-3xl mb-2">{course.icon}</div>
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                </div>
                <span className="text-sm text-primary font-bold">{course.progress}%</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${course.color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
