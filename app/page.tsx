"use client"

import { LanguageProvider } from "@/lib/language-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero"
import { WhatIsSection } from "@/components/sections/what-is"
import { BenefitsSection } from "@/components/sections/benefits"
import { SerumsSection } from "@/components/sections/serums"
import { ForWhomSection } from "@/components/sections/for-whom"
import { HowItWorksSection } from "@/components/sections/how-it-works"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { ContactSection } from "@/components/sections/contact"
import { FAQSection } from "@/components/sections/faq"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <Navbar />
        <HeroSection />
        <WhatIsSection />
        <BenefitsSection />
        <SerumsSection />
        <ForWhomSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <ContactSection />
        <FAQSection />
        <Footer />
        <WhatsAppButton />
      </main>
    </LanguageProvider>
  )
}
