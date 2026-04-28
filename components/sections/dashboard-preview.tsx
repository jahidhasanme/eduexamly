'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function DashboardPreview() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">
          Beautiful <span className="gradient-text">Dashboard</span>
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Access all your courses, exams, and analytics in one elegant, easy-to-use dashboard
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="glass-card p-8 rounded-2xl border border-white/10 overflow-hidden"
      >
        {/* Dashboard Mock */}
        <div className="space-y-6">
          {/* Header Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Courses Enrolled', value: '8', icon: '📚' },
              { label: 'Current GPA', value: '3.85', icon: '⭐' },
              { label: 'Exams This Week', value: '3', icon: '📅' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="glass-card p-4 rounded-lg border border-white/5"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, delay: index * 0.3, repeat: Infinity }}
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-foreground/60 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Charts & Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Chart Placeholder */}
            <div className="glass-card p-6 rounded-lg border border-white/5">
              <h3 className="font-semibold mb-4">Performance Over Time</h3>
              <div className="h-40 flex items-end justify-around gap-2">
                {[60, 72, 68, 82, 78, 90, 88].map((height, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t"
                    style={{ height: `${(height / 100) * 100}%` }}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(height / 100) * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  />
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="glass-card p-6 rounded-lg border border-white/5">
              <h3 className="font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: 'Completed React Exam', time: '2 hours ago' },
                  { action: 'Submitted Assignment', time: '5 hours ago' },
                  { action: 'Joined Web Dev Course', time: '1 day ago' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-sm border-b border-white/5 pb-3 last:border-0">
                    <span className="text-foreground/80">{item.action}</span>
                    <span className="text-foreground/50">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Courses */}
          <div className="glass-card p-6 rounded-lg border border-white/5">
            <h3 className="font-semibold mb-4">Upcoming Deadlines</h3>
            <div className="space-y-3">
              {[
                { title: 'Project Submission - Web Dev', date: 'May 20', days: 'in 3 days', color: 'from-primary' },
                { title: 'Final Exam - React Advanced', date: 'May 25', days: 'in 8 days', color: 'from-secondary' },
                { title: 'Case Study - Data Science', date: 'May 30', days: 'in 13 days', color: 'from-accent' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-foreground/50">{item.date}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded bg-gradient-to-r ${item.color} to-transparent text-white`}>
                    {item.days}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
