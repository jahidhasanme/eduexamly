'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function ExamManagement() {
  const exams = [
    {
      name: 'Final Exam - React',
      date: 'May 15, 2024',
      status: 'Upcoming',
      statusColor: 'text-primary',
      questions: 50,
      duration: '2 hours',
    },
    {
      name: 'Midterm - JavaScript',
      date: 'May 8, 2024',
      status: 'In Progress',
      statusColor: 'text-secondary',
      questions: 40,
      duration: '1.5 hours',
    },
    {
      name: 'Quiz - HTML & CSS',
      date: 'May 1, 2024',
      status: 'Completed',
      statusColor: 'text-accent',
      questions: 20,
      duration: '30 mins',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Demo Exams */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {exams.map((exam, index) => (
            <motion.div
              key={index}
              className="glass-card-hover p-6 rounded-xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-lg mb-1">{exam.name}</h3>
                  <p className="text-sm text-foreground/60">{exam.date}</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${exam.statusColor} bg-white/5`}>
                  {exam.status}
                </span>
              </div>

              <div className="flex gap-4 text-sm text-foreground/70">
                <div className="flex items-center gap-1">
                  <span>📝</span>
                  <span>{exam.questions} Questions</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>⏱️</span>
                  <span>{exam.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Exam Management <span className="gradient-text">Perfected</span>
          </h2>
          <p className="text-lg text-foreground/70 mb-8">
            Create, schedule, and manage exams with advanced features like random question ordering, time limits, and automatic grading.
          </p>

          <ul className="space-y-4">
            {[
              'Multiple question types: MCQ, short answer, essay, matching',
              'Flexible scheduling with customizable exam windows',
              'Randomized question pools to prevent cheating',
              'Automatic and manual grading options',
              'Detailed performance analytics and reports',
              'Question bank with tagging and categorization',
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-accent text-xl mt-1">✓</span>
                <span className="text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
