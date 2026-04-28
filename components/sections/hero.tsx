"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  const handleScroll = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 2 }}
          className="absolute top-20 left-10 w-72 h-72 bg-primary-blue/10 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-primary-green/10 rounded-full blur-3xl"
        />
        
        {/* Floating elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-1/4 w-4 h-4 bg-primary-blue/30 rounded-full"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/3 left-1/4 w-6 h-6 bg-primary-green/30 rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-primary-blue/10 text-primary-blue px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 bg-primary-green rounded-full animate-pulse" />
              VitalMente Clinic
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
            >
              <span className="text-balance">{t("hero.title")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 text-pretty"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                className="bg-primary-blue hover:bg-primary-blue/90 text-white shadow-lg shadow-primary-blue/25 group"
                onClick={() => handleScroll("#serums")}
              >
                {t("hero.cta1")}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-green text-primary-green hover:bg-primary-green/10 group"
                onClick={() => handleScroll("#contact")}
              >
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                {t("hero.cta2")}
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200"
            >
              {[
                { value: "100%", label: "Absorción" },
                { value: "1000+", label: "Pacientes" },
                { value: "15+", label: "Sueros" },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-primary-blue">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary-blue/20"
              />
              
              {/* Inner content */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary-blue/10 to-primary-green/10 flex items-center justify-center overflow-hidden">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-center p-8"
                >
                  {/* IV Drip Illustration */}
                  <motion.svg
                    viewBox="0 0 120 160"
                    className="w-32 h-40 mx-auto mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    {/* IV Bag */}
                    <rect
                      x="25"
                      y="10"
                      width="70"
                      height="50"
                      rx="8"
                      fill="url(#bagGradient)"
                      stroke="#0A84FF"
                      strokeWidth="2"
                    />
                    <rect
                      x="35"
                      y="18"
                      width="50"
                      height="35"
                      rx="4"
                      fill="#E0F2FE"
                    />
                    
                    {/* Tube */}
                    <path
                      d="M60 60 L60 100 Q60 110 70 110 L80 110"
                      fill="none"
                      stroke="#0A84FF"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    
                    {/* Drip chamber */}
                    <ellipse cx="60" cy="75" rx="8" ry="12" fill="#E0F2FE" stroke="#0A84FF" strokeWidth="2" />
                    
                    {/* Droplets animation */}
                    <motion.circle
                      cx="60"
                      cy="70"
                      r="2"
                      fill="#0A84FF"
                      animate={{ cy: [68, 82, 68], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    
                    {/* Vitamins text */}
                    <text x="60" y="35" textAnchor="middle" fill="#0A84FF" fontSize="8" fontWeight="bold">
                      VITAMINS
                    </text>
                    
                    <defs>
                      <linearGradient id="bagGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#DBEAFE" />
                        <stop offset="100%" stopColor="#A7F3D0" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                  
                  <p className="text-primary-blue font-semibold">Sueroterapia</p>
                  <p className="text-sm text-gray-500">IV Therapy</p>
                </motion.div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute top-0 right-0 bg-white rounded-xl shadow-lg p-3"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-green/10 rounded-full flex items-center justify-center">
                    <span className="text-primary-green text-lg">💧</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Hidratación</p>
                    <p className="text-xs text-gray-500">100%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-10 left-0 bg-white rounded-xl shadow-lg p-3"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-blue/10 rounded-full flex items-center justify-center">
                    <span className="text-primary-blue text-lg">⚡</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Energía</p>
                    <p className="text-xs text-gray-500">+200%</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-gray-400 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
