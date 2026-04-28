'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'High School Teacher',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    content: 'EduExamly has completely transformed how I manage my classes. The exam grading alone saves me hours every week!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'University Professor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
    content: 'The analytics dashboard gives me insights I never had before. I can now identify struggling students immediately.',
    rating: 5,
  },
  {
    name: 'Emma Davis',
    role: 'Student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
    content: 'Learning is so much more engaging with EduExamly. The course materials are beautifully organized and easy to navigate.',
    rating: 5,
  },
  {
    name: 'James Wilson',
    role: 'School Administrator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
    content: 'Managing multiple teachers and courses is now effortless. The platform scales perfectly for our institution.',
    rating: 5,
  },
]

export default function Testimonials() {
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
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Loved by Educators & Students</h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Join thousands of satisfied users who have transformed their learning experience
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="glass-card-hover p-8 rounded-2xl"
          >
            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              &ldquo;{testimonial.content}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full border border-primary/30"
              />
              <div>
                <h4 className="font-semibold">{testimonial.name}</h4>
                <p className="text-sm text-foreground/60">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
