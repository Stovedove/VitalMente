"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Droplets, Zap, Shield, Brain, Activity, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const benefits = [
  {
    icon: Droplets,
    titleKey: "benefits.hydration",
    descKey: "benefits.hydration.desc",
    gradient: "from-blue-400 to-cyan-400",
    bgGradient: "from-blue-50 to-cyan-50",
  },
  {
    icon: Zap,
    titleKey: "benefits.energy",
    descKey: "benefits.energy.desc",
    gradient: "from-amber-400 to-orange-400",
    bgGradient: "from-amber-50 to-orange-50",
  },
  {
    icon: Shield,
    titleKey: "benefits.immunity",
    descKey: "benefits.immunity.desc",
    gradient: "from-emerald-400 to-green-400",
    bgGradient: "from-emerald-50 to-green-50",
  },
  {
    icon: Brain,
    titleKey: "benefits.wellness",
    descKey: "benefits.wellness.desc",
    gradient: "from-violet-400 to-purple-400",
    bgGradient: "from-violet-50 to-purple-50",
  },
  {
    icon: Activity,
    titleKey: "benefits.recovery",
    descKey: "benefits.recovery.desc",
    gradient: "from-rose-400 to-pink-400",
    bgGradient: "from-rose-50 to-pink-50",
  },
  {
    icon: Sparkles,
    titleKey: "benefits.antiaging",
    descKey: "benefits.antiaging.desc",
    gradient: "from-primary-blue to-primary-green",
    bgGradient: "from-blue-50 to-emerald-50",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export function BenefitsSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="benefits"
      className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white"
      ref={ref}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary-green font-semibold text-sm uppercase tracking-wider mb-4">
            Beneficios
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {t("benefits.title")}
          </h2>
          <p className="text-lg text-gray-600">
            Descubre todos los beneficios que la sueroterapia puede aportar a tu salud y bienestar
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.titleKey}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative group bg-gradient-to-br ${benefit.bgGradient} rounded-2xl p-6 lg:p-8 overflow-hidden cursor-pointer`}
            >
              {/* Background decoration */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-5 shadow-lg`}
              >
                <benefit.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-blue transition-colors">
                {t(benefit.titleKey)}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t(benefit.descKey)}
              </p>

              {/* Hover indicator */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
                className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${benefit.gradient}`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
