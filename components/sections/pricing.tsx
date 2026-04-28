'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for getting started',
    features: [
      'Up to 3 courses',
      '100 students',
      'Basic exams',
      'Email support',
      'Community forum',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    price: '$29',
    period: '/month',
    description: 'Best for educators',
    features: [
      'Unlimited courses',
      'Unlimited students',
      'Advanced exam types',
      'Priority email support',
      'Advanced analytics',
      'Custom branding',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Everything in Professional',
      'Dedicated support',
      'API access',
      'SSO integration',
      'Custom integrations',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Choose the perfect plan for your needs. Always flexible and scalable.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`relative rounded-2xl border transition-all ${
              plan.highlighted
                ? 'glass-card border-primary/50 ring-2 ring-primary/30 scale-105'
                : 'glass-card border-white/10'
            }`}
          >
            {/* Featured Badge */}
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </span>
              </div>
            )}

            <div className="p-8">
              {/* Plan Name */}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-foreground/60 text-sm mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-foreground/60 ml-2">{plan.period}</span>}
              </div>

              {/* CTA Button */}
              <Link href="/auth/register" className="block mb-8">
                <Button
                  className="w-full"
                  variant={plan.highlighted ? 'default' : 'outline'}
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </Link>

              {/* Divider */}
              <div className="border-t border-white/10 mb-8" />

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FAQ Note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <p className="text-foreground/60">
          Questions about pricing? <a href="#faq" className="text-primary hover:underline">Check our FAQ</a> or{' '}
          <a href="/contact" className="text-primary hover:underline">contact us</a>
        </p>
      </motion.div>
    </section>
  )
}
