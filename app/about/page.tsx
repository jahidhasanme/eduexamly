'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Users, Target, Lightbulb } from 'lucide-react'
import Navigation from '@/components/navigation'

export default function AboutPage() {
  const team = [
    { name: 'Sarah Chen', role: 'CEO & Founder', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
    { name: 'Michael Torres', role: 'CTO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael' },
    { name: 'Emma Wilson', role: 'Head of Education', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma' },
    { name: 'James Park', role: 'Lead Designer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james' },
  ]

  const values = [
    {
      icon: Target,
      title: 'Student-First',
      description: 'Everything we build is designed with students and educators in mind.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously innovate to stay ahead of the curve in EdTech.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We build a vibrant community where learning thrives together.',
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">About EduExamly</h1>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            We&apos;re on a mission to transform education by making learning more accessible, engaging, and effective for everyone.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-card p-12 rounded-2xl border border-white/10 mb-16"
        >
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg text-foreground/80 leading-relaxed mb-6">
            At EduExamly, we believe education should be universally accessible, engaging, and personalized. We&apos;re building the platform that empowers teachers to teach effectively and students to learn better.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Our goal is to eliminate barriers to quality education and make advanced learning tools available to every institution, regardless of size or budget.
          </p>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  className="glass-card-hover p-8 rounded-xl"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="glass-card-hover p-6 rounded-xl text-center"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-primary"
                />
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-sm text-foreground/60">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-16 border-t border-b border-white/10"
        >
          {[
            { number: '10K+', label: 'Active Users' },
            { number: '500+', label: 'Schools & Universities' },
            { number: '50K+', label: 'Exams Created' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
              <p className="text-foreground/70">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
