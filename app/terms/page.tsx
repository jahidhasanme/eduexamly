'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-foreground/60 mb-8">Last updated: January 2024</p>

          <div className="space-y-8">
            {[
              {
                title: '1. Acceptance of Terms',
                content:
                  'By accessing and using EduExamly, you accept and agree to be bound by the terms and provision of this agreement.',
              },
              {
                title: '2. Use License',
                content:
                  'Permission is granted to temporarily download one copy of the materials (information or software) on EduExamly for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.',
              },
              {
                title: '3. Disclaimer',
                content:
                  'The materials on EduExamly are provided on an &quot;as is&quot; basis. EduExamly makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.',
              },
              {
                title: '4. Limitations',
                content:
                  'In no event shall EduExamly or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on EduExamly.',
              },
              {
                title: '5. Accuracy of Materials',
                content:
                  'The materials appearing on EduExamly could include technical, typographical, or photographic errors. EduExamly does not warrant that any of the materials on EduExamly are accurate, complete, or current.',
              },
              {
                title: '6. Links',
                content:
                  'EduExamly has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by EduExamly of the site. Use of any such linked website is at the user&apos;s own risk.',
              },
              {
                title: '7. Modifications',
                content:
                  'EduExamly may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.',
              },
              {
                title: '8. User Responsibilities',
                content:
                  'You agree not to use EduExamly for any unlawful purposes or in any way that could damage, disable, or impair the service. You are responsible for maintaining the confidentiality of your account information.',
              },
              {
                title: '9. Intellectual Property Rights',
                content:
                  'Unless otherwise stated, EduExamly and its licensors own the intellectual property rights for all material on EduExamly. All intellectual property rights are reserved.',
              },
              {
                title: '10. Governing Law',
                content:
                  'These terms and conditions are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts located in that location.',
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
