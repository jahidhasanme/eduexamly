'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How much does EduExamly cost?',
    answer: 'We offer a free tier for getting started, and professional plans starting at $29/month. Organizations can also opt for our Enterprise plan with custom pricing and dedicated support.',
  },
  {
    question: 'Can I create unlimited courses?',
    answer: 'Yes! With our Professional plan and above, you can create unlimited courses with unlimited students. The free tier allows up to 3 courses.',
  },
  {
    question: 'How are exams graded?',
    answer: 'Multiple choice and true/false questions are graded automatically. Short answer and essay questions can be auto-graded using our AI or manually reviewed by teachers. You have full control over the process.',
  },
  {
    question: 'Is there a proctoring feature?',
    answer: 'Yes, we offer integrated exam proctoring with webcam monitoring, screen recording, and AI-powered integrity checks to ensure exam security.',
  },
  {
    question: 'Can I integrate with other tools?',
    answer: 'Absolutely! Our API allows integration with popular tools like Google Classroom, Canvas, Zoom, and many others. Enterprise plans include custom integrations.',
  },
  {
    question: 'What kind of analytics are available?',
    answer: 'We provide comprehensive analytics including student performance tracking, question difficulty analysis, learning path recommendations, and detailed progress reports.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
        <p className="text-lg text-foreground/70">
          Everything you need to know about EduExamly
        </p>
      </motion.div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="glass-card rounded-lg border border-white/10 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
              <h3 className="text-left font-semibold text-lg">{faq.question}</h3>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
              </motion.div>
            </button>

            {/* Answer */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: openIndex === index ? 'auto' : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-4 text-foreground/70 border-t border-white/5">
                {faq.answer}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Contact note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-12 text-center glass-card p-8 rounded-xl border border-white/10"
      >
        <p className="text-lg text-foreground/80 mb-2">
          Can&apos;t find the answer you&apos;re looking for?
        </p>
        <a href="/contact" className="text-primary hover:text-primary/80 font-semibold">
          Contact our support team →
        </a>
      </motion.div>
    </section>
  )
}
