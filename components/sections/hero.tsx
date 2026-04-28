'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Users, Zap, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'

export default function Hero() {
  const { isAuthenticated } = useAuth()

  const easeCubic1: any = [0.22, 1, 0.36, 1]
  const easeCubic2: any = [0.42, 0, 0.58, 1]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeCubic1 },
    },
  }

  const floatingVariants = {
    float: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: easeCubic2,
      },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        {/* Primary blob */}
        <motion.div 
          className="absolute top-10 left-0 w-96 h-96 bg-gradient-to-br from-primary/30 to-transparent rounded-full mix-blend-screen blur-3xl"
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: easeCubic2 }}
        />
        {/* Secondary blob */}
        <motion.div 
          className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-secondary/20 to-transparent rounded-full mix-blend-screen blur-3xl"
          animate={{ 
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: easeCubic2 }}
        />
        {/* Accent blob */}
        <motion.div 
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-80 h-80 bg-gradient-to-tr from-accent/20 to-transparent rounded-full mix-blend-screen blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: easeCubic2 }}
        />
      </div>

      <motion.div
        className="max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Heading with gradient - Animated */}
        <motion.div variants={itemVariants} className="mb-8 sm:mb-12">
          <motion.h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeCubic1 }}
          >
            <span className="gradient-text block mb-2 sm:mb-3">Empower Learning</span>
            <span className="text-foreground">Inspire Excellence</span>
          </motion.h1>
        </motion.div>

        {/* Subheading - Elegant */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-foreground/60 mb-10 sm:mb-14 max-w-2xl mx-auto font-medium"
        >
          The complete learning platform. Create courses, manage exams, and track progress beautifully.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12">
          {isAuthenticated ? (
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button size="lg" className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white px-6 sm:px-8 font-semibold shadow-lg hover:shadow-xl transition-all">
                Dashboard
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/auth/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white px-6 sm:px-8 font-semibold shadow-lg hover:shadow-xl transition-all">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/auth/login" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full px-6 sm:px-8 font-semibold">
                  Sign In
                </Button>
              </Link>
            </>
          )}
        </motion.div>

        {/* Feature Pills - Compact */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-2 mb-16 sm:mb-20"
        >
          {[
            { icon: BookOpen, label: 'Courses' },
            { icon: Target, label: 'Exams' },
            { icon: Users, label: 'Collaborate' },
            { icon: Zap, label: 'Analytics' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -3 }}
              className="px-3 py-1.5 rounded-full glass-card border border-white/20 backdrop-blur-md flex items-center gap-1.5 text-xs sm:text-sm font-medium hover:border-primary/50 transition-all"
            >
              <feature.icon className="w-3.5 h-3.5 text-primary" />
              <span className="hidden sm:inline">{feature.label}</span>
              <span className="sm:hidden">{feature.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={itemVariants}
          className="mb-16 sm:mb-20"
        >
          <div className="text-foreground/60 font-medium text-xs uppercase tracking-wide mb-6">Trusted Globally</div>
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {[
              { number: '50K+', label: 'Students', emoji: '👨‍🎓' },
              { number: '2K+', label: 'Schools', emoji: '🏫' },
              { number: '100K+', label: 'Exams', emoji: '✏️' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="glass-card p-3 sm:p-6 rounded-xl border border-white/20 backdrop-blur-md"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-2xl sm:text-3xl mb-2">{stat.emoji}</div>
                <div className="text-xl sm:text-3xl font-bold gradient-text mb-1">{stat.number}</div>
                <div className="text-xs sm:text-sm text-foreground/60 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Educational Environment - Floating Feature Cards */}
        <motion.div
          variants={itemVariants}
          className="relative mb-12 sm:mb-16"
        >
          <div className="text-foreground/60 font-medium text-xs uppercase tracking-wide mb-8 text-center">Key Features</div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {/* Card 1 - Course Management */}
            <motion.div
              className="glass-card-hover p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 backdrop-blur-md"
              whileHover={{ y: -8, scale: 1.02 }}
              animate={floatingVariants.float}
              transition={{ ...floatingVariants.float.transition, delay: 0 }}
            >
              <motion.div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center mb-3 sm:mb-4">
                <BookOpen className="w-6 sm:w-7 h-6 sm:h-7 text-primary" />
              </motion.div>
              <h3 className="text-base sm:text-lg font-bold mb-2">Smart Courses</h3>
              <p className="text-xs sm:text-sm text-foreground/70">Interactive learning paths with multimedia content</p>
            </motion.div>

            {/* Card 2 - Intelligent Testing */}
            <motion.div
              className="glass-card-hover p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 backdrop-blur-md"
              whileHover={{ y: -8, scale: 1.02 }}
              animate={floatingVariants.float}
              transition={{ ...floatingVariants.float.transition, delay: 0.2 }}
            >
              <motion.div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-secondary/30 to-secondary/10 flex items-center justify-center mb-3 sm:mb-4">
                <Target className="w-6 sm:w-7 h-6 sm:h-7 text-secondary" />
              </motion.div>
              <h3 className="text-base sm:text-lg font-bold mb-2">Smart Exams</h3>
              <p className="text-xs sm:text-sm text-foreground/70">AI-powered testing with instant grading</p>
            </motion.div>

            {/* Card 3 - Analytics */}
            <motion.div
              className="glass-card-hover p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 backdrop-blur-md"
              whileHover={{ y: -8, scale: 1.02 }}
              animate={floatingVariants.float}
              transition={{ ...floatingVariants.float.transition, delay: 0.4 }}
            >
              <motion.div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center mb-3 sm:mb-4">
                <Zap className="w-6 sm:w-7 h-6 sm:h-7 text-accent" />
              </motion.div>
              <h3 className="text-base sm:text-lg font-bold mb-2">Analytics</h3>
              <p className="text-xs sm:text-sm text-foreground/70">Real-time progress tracking & insights</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
