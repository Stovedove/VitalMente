"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  Battery,
  Droplets,
  Activity,
  Bone,
  Dumbbell,
  Heart,
  Sparkles,
  Shield,
  AlertTriangle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const indications = [
  { icon: Battery, key: "forWhom.fatigue", color: "text-amber-500" },
  { icon: Droplets, key: "forWhom.dehydration", color: "text-blue-500" },
  { icon: Activity, key: "forWhom.diabetes", color: "text-indigo-500" },
  { icon: Bone, key: "forWhom.bones", color: "text-stone-500" },
  { icon: Dumbbell, key: "forWhom.athletes", color: "text-red-500" },
  { icon: Heart, key: "forWhom.recovery", color: "text-rose-500" },
  { icon: Sparkles, key: "forWhom.beauty", color: "text-pink-500" },
  { icon: Shield, key: "forWhom.immune", color: "text-emerald-500" },
]

const contraindications = [
  { icon: XCircle, key: "contra.kidney" },
  { icon: XCircle, key: "contra.heart" },
  { icon: XCircle, key: "contra.allergies" },
  { icon: AlertCircle, key: "contra.pregnancy" },
  { icon: XCircle, key: "contra.infections" },
]

export function ForWhomSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="for-whom" className="py-20 md:py-32 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Indications */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-green/10 text-primary-green px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Indicaciones
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("forWhom.title")}
            </h2>
            <p className="text-gray-600 mb-8">{t("forWhom.subtitle")}</p>

            <div className="space-y-4">
              {indications.map((item, index) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-default"
                >
                  <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <p className="text-gray-700 font-medium">{t(item.key)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contraindications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <AlertTriangle className="w-4 h-4" />
              Importante
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("contra.title")}
            </h2>
            <p className="text-gray-600 mb-8">{t("contra.subtitle")}</p>

            <div className="space-y-4 mb-8">
              {contraindications.map((item, index) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-rose-100"
                >
                  <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-rose-500" />
                  </div>
                  <p className="text-gray-700 font-medium">{t(item.key)}</p>
                </motion.div>
              ))}
            </div>

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-bold text-amber-800 mb-2">
                    {t("disclaimer.title")}
                  </h4>
                  <p className="text-amber-700 text-sm leading-relaxed">
                    {t("disclaimer.text")}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
