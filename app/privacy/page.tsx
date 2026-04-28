'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-foreground/60 mb-8">Last updated: January 2024</p>

          <div className="prose prose-invert max-w-none space-y-8">
            {[
              {
                title: '1. Introduction',
                content:
                  'At EduExamly, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and otherwise handle your information when you use our website and services.',
              },
              {
                title: '2. Information We Collect',
                content:
                  'We collect information you provide directly (such as name, email, and account details) and information collected automatically (such as usage data, IP addresses, and device information).',
              },
              {
                title: '3. How We Use Your Information',
                content:
                  'We use your information to provide, maintain, and improve our services, communicate with you, and comply with legal obligations.',
              },
              {
                title: '4. Data Security',
                content:
                  'We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.',
              },
              {
                title: '5. Your Rights',
                content:
                  'You have the right to access, correct, and delete your personal data. You can also object to certain processing and request data portability.',
              },
              {
                title: '6. Cookies',
                content:
                  'We use cookies to enhance your experience. You can control cookie settings in your browser preferences.',
              },
              {
                title: '7. Third-Party Services',
                content:
                  'We may use third-party services for analytics and other purposes. These services are bound by their own privacy policies.',
              },
              {
                title: '8. Contact Us',
                content:
                  'If you have questions about this Privacy Policy, please contact us at privacy@eduexamly.com.',
              },
            ].map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-xl border border-white/10"
              >
                <h2 className="text-2xl font-semibold mb-3">{section.title}</h2>
                <p className="text-foreground/80">{section.content}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
