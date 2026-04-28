"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Droplets, Zap, Shield, Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const benefits = [
  { icon: Droplets, key: "what.benefit1", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: Zap, key: "what.benefit2", color: "text-amber-500", bg: "bg-amber-50" },
  { icon: Shield, key: "what.benefit3", color: "text-emerald-500", bg: "bg-emerald-50" },
  { icon: Heart, key: "what.benefit4", color: "text-rose-500", bg: "bg-rose-50" },
]

export function WhatIsSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="what" className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 to-primary-green/5 rounded-3xl transform rotate-3" />
              
              {/* Main card */}
              <motion.div
                initial={{ scale: 0.9 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative bg-white rounded-3xl shadow-2xl p-8 h-full flex flex-col justify-center"
              >
                {/* Comparison visual */}
                <div className="space-y-8">
                  {/* Oral Supplements */}
                  <div className="relative">
                    <p className="text-sm font-medium text-gray-500 mb-3">Suplementos Orales</p>
                    <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: "30%" } : {}}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gray-400 rounded-full"
                      />
                    </div>
                    <p className="text-sm text-gray-400 mt-1">20-40% absorción</p>
                  </div>

                  {/* IV Therapy */}
                  <div className="relative">
                    <p className="text-sm font-medium text-primary-blue mb-3">Sueroterapia IV</p>
                    <div className="h-4 bg-primary-blue/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: "100%" } : {}}
                        transition={{ duration: 1.5, delay: 0.7 }}
                        className="h-full bg-gradient-to-r from-primary-blue to-primary-green rounded-full"
                      />
                    </div>
                    <p className="text-sm text-primary-green font-semibold mt-1">100% absorción</p>
                  </div>
                </div>

                {/* Decorative elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-4 -right-4 w-12 h-12 bg-primary-green/10 rounded-full flex items-center justify-center"
                >
                  <Droplets className="w-6 h-6 text-primary-green" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 w-10 h-10 bg-primary-blue/10 rounded-full flex items-center justify-center"
                >
                  <Zap className="w-5 h-5 text-primary-blue" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="inline-block text-primary-blue font-semibold text-sm uppercase tracking-wider mb-4"
            >
              Descubre
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            >
              {t("what.title")}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-lg text-gray-600 mb-8 leading-relaxed"
            >
              {t("what.description")}
            </motion.p>

            {/* Benefits grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3 p-4 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className={`${benefit.bg} rounded-lg p-2 group-hover:scale-110 transition-transform`}>
                    <benefit.icon className={`w-5 h-5 ${benefit.color}`} />
                  </div>
                  <p className="text-gray-700 text-sm font-medium">{t(benefit.key)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
