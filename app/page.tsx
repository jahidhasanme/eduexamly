'use client'

import Hero from '@/components/sections/hero'
import Features from '@/components/sections/features'
import LmsDemo from '@/components/sections/lms-demo'
import ExamManagement from '@/components/sections/exam-management'
import DashboardPreview from '@/components/sections/dashboard-preview'
import HowItWorks from '@/components/sections/how-it-works'
import Pricing from '@/components/sections/pricing'
import Testimonials from '@/components/sections/testimonials'
import FAQ from '@/components/sections/faq'
import CTA from '@/components/sections/cta'
import Footer from '@/components/sections/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Add padding top for fixed navbar */}
      <div className="pt-16">
        <Hero />
        <Features />
        <LmsDemo />
        <ExamManagement />
        <DashboardPreview />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </div>
  )
}
