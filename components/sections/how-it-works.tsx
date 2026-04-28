'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Create Your Account',
    description: 'Sign up as a student, teacher, or administrator in just 30 seconds.',
    icon: '👤',
  },
  {
    number: '02',
    title: 'Explore Courses',
    description: 'Browse our library or create your own custom learning paths.',
    icon: '🔍',
  },
  {
    number: '03',
    title: 'Take Exams',
    description: 'Complete assessments with instant feedback and detailed performance analysis.',
    icon: '✍️',
  },
  {
    number: '04',
    title: 'Track Progress',
    description: 'Monitor your learning journey with comprehensive analytics and reports.',
    icon: '📈',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">How It Works</h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Get started in minutes with our simple four-step process
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Arrow connector (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 -right-4 text-primary/20 scale-150">
                  <ArrowRight />
                </div>
              )}

              <div className="glass-card-hover p-8 rounded-2xl h-full">
                {/* Step Number */}
                <div className="text-5xl font-bold gradient-text mb-4 opacity-40">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-4xl mb-4">{step.icon}</div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>

                {/* Description */}
                <p className="text-foreground/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}
