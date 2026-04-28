'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { BookOpen, Clock, CheckCircle2, BarChart3, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import DashboardHeader from '@/components/dashboard-header'

export default function DashboardPage() {
  const { user, isAuthenticated, logout, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-foreground/60">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const courses = [
    {
      title: 'React Advanced Patterns',
      progress: 75,
      students: 342,
      icon: '⚛️',
      color: 'from-primary to-blue-500',
    },
    {
      title: 'Web Development Fundamentals',
      progress: 45,
      students: 521,
      icon: '🌐',
      color: 'from-secondary to-purple-500',
    },
    {
      title: 'Data Science Essentials',
      progress: 60,
      students: 287,
      icon: '📊',
      color: 'from-accent to-green-500',
    },
    {
      title: 'Cloud Computing 101',
      progress: 30,
      students: 198,
      icon: '☁️',
      color: 'from-blue-400 to-cyan-500',
    },
  ]

  const upcomingExams = [
    {
      title: 'Final Exam - React',
      date: 'May 15, 2024',
      time: '2:00 PM',
      duration: '2 hours',
      questions: 50,
      status: 'upcoming',
    },
    {
      title: 'Midterm - JavaScript',
      date: 'May 8, 2024',
      time: '10:00 AM',
      duration: '1.5 hours',
      questions: 40,
      status: 'upcoming',
    },
    {
      title: 'Quiz - HTML & CSS',
      date: 'May 1, 2024',
      time: '3:00 PM',
      duration: '30 mins',
      questions: 20,
      status: 'completed',
    },
  ]

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <DashboardHeader
        userName={user.name}
        userRole={user.role}
        userAvatar={user.avatar || ''}
        onLogout={handleLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 mt-4"
        >
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
          <p className="text-foreground/60">Here&apos;s your learning dashboard and progress overview</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Courses Enrolled', value: '8', icon: '📚', color: 'from-primary' },
            { label: 'Completed Exams', value: '12', icon: '✅', color: 'from-accent' },
            { label: 'Current GPA', value: '3.85', icon: '⭐', color: 'from-secondary' },
            { label: 'Study Hours', value: '127', icon: '⏱️', color: 'from-blue-400' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="glass-card-hover p-6 rounded-xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
              <p className="text-sm text-foreground/60">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Courses Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-primary" />
                  Your Courses
                </h2>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Course
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courses.map((course, index) => (
                  <motion.div
                    key={index}
                    className="glass-card-hover p-6 rounded-xl cursor-pointer"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-3xl mb-3">{course.icon}</div>
                    <h3 className="font-semibold mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-xs text-foreground/60 mb-4">{course.students} students</p>

                    {/* Progress */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span>Progress</span>
                        <span className="text-primary font-bold">{course.progress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${course.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Performance Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="glass-card p-6 rounded-xl border border-white/10"
            >
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                <BarChart3 className="w-6 h-6 text-primary" />
                Performance Over Time
              </h2>

              <div className="h-48 flex items-end justify-around gap-2">
                {[60, 72, 68, 82, 78, 90, 88].map((height, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t cursor-pointer hover:opacity-80 transition-opacity relative group"
                    style={{ height: `${(height / 100) * 100}%` }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(height / 100) * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {height}%
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-foreground/60 mt-4">
                <span>Week 1</span>
                <span>Week 7</span>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-6 rounded-xl border border-white/10 h-fit"
          >
            <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
              <Clock className="w-6 h-6 text-secondary" />
              Upcoming Exams
            </h2>

            <div className="space-y-4">
              {upcomingExams.map((exam, index) => (
                <motion.div
                  key={index}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    exam.status === 'completed'
                      ? 'bg-accent/5 border-accent/30'
                      : 'glass-card border-white/10 hover:border-primary/50'
                  }`}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-sm line-clamp-2">{exam.title}</h3>
                    {exam.status === 'completed' && (
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    )}
                  </div>

                  <div className="space-y-1 text-xs text-foreground/70">
                    <p>📅 {exam.date}</p>
                    <p>🕐 {exam.time}</p>
                    <p>⏱️ {exam.duration}</p>
                    <p>📝 {exam.questions} questions</p>
                  </div>

                  {exam.status === 'upcoming' && (
                    <Button size="sm" className="w-full mt-3 h-7 bg-primary hover:bg-primary/90">
                      Start Exam
                    </Button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
