"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ClipboardCheck, FlaskConical, Syringe, CalendarCheck } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const steps = [
  {
    icon: ClipboardCheck,
    titleKey: "how.step1.title",
    descKey: "how.step1.desc",
    color: "from-blue-400 to-primary-blue",
  },
  {
    icon: FlaskConical,
    titleKey: "how.step2.title",
    descKey: "how.step2.desc",
    color: "from-emerald-400 to-primary-green",
  },
  {
    icon: Syringe,
    titleKey: "how.step3.title",
    descKey: "how.step3.desc",
    color: "from-violet-400 to-purple-500",
  },
  {
    icon: CalendarCheck,
    titleKey: "how.step4.title",
    descKey: "how.step4.desc",
    color: "from-amber-400 to-orange-500",
  },
]

export function HowItWorksSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="how" className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary-blue font-semibold text-sm uppercase tracking-wider mb-4">
            Proceso
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {t("how.title")}
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection line - Desktop */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-blue via-primary-green to-amber-400" />

          <div className="grid md:grid-cols-4 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.titleKey}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="relative"
              >
                {/* Step number - Mobile */}
                <div className="md:hidden absolute -left-2 top-0 w-8 h-8 bg-primary-blue text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>

                {/* Content card */}
                <div className="group pl-10 md:pl-0">
                  {/* Icon wrapper */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative mx-auto w-20 h-20 mb-6"
                  >
                    {/* Background glow */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity`}
                    />
                    {/* Icon container */}
                    <div
                      className={`relative w-full h-full bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-lg`}
                    >
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    {/* Step number - Desktop */}
                    <div className="hidden md:flex absolute -bottom-2 -right-2 w-8 h-8 bg-white border-2 border-gray-100 rounded-full items-center justify-center text-sm font-bold text-gray-700 shadow-md">
                      {index + 1}
                    </div>
                  </motion.div>

                  {/* Text content */}
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-blue transition-colors">
                      {t(step.titleKey)}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>

                {/* Arrow - Mobile */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.15 }}
                      className="w-0.5 h-8 bg-gradient-to-b from-gray-200 to-gray-300"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
