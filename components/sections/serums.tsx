"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { Clock, DollarSign, FlaskConical, CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

type CategoryKey = "all" | "hydration" | "energy" | "diabetes" | "bones" | "immune" | "beauty" | "detox" | "sports"

const categories: { key: CategoryKey; labelKey: string }[] = [
  { key: "all", labelKey: "serums.all" },
  { key: "hydration", labelKey: "serums.hydration" },
  { key: "energy", labelKey: "serums.energy" },
  { key: "diabetes", labelKey: "serums.diabetes" },
  { key: "bones", labelKey: "serums.bones" },
  { key: "immune", labelKey: "serums.immune" },
  { key: "beauty", labelKey: "serums.beauty" },
  { key: "detox", labelKey: "serums.detox" },
  { key: "sports", labelKey: "serums.sports" },
]

interface Serum {
  id: string
  nameKey: string
  descKey: string
  ingredientsKey: string
  benefitsKey: string
  category: CategoryKey
  duration: string
  price: string
  color: string
}

const serums: Serum[] = [
  {
    id: "hydra",
    nameKey: "serum.hydra.name",
    descKey: "serum.hydra.desc",
    ingredientsKey: "serum.hydra.ingredients",
    benefitsKey: "serum.hydra.benefits",
    category: "hydration",
    duration: "30-45",
    price: "$80 - $120",
    color: "from-blue-400 to-cyan-400",
  },
  {
    id: "energy",
    nameKey: "serum.energy.name",
    descKey: "serum.energy.desc",
    ingredientsKey: "serum.energy.ingredients",
    benefitsKey: "serum.energy.benefits",
    category: "energy",
    duration: "45-60",
    price: "$100 - $150",
    color: "from-amber-400 to-orange-400",
  },
  {
    id: "diabetes",
    nameKey: "serum.diabetes.name",
    descKey: "serum.diabetes.desc",
    ingredientsKey: "serum.diabetes.ingredients",
    benefitsKey: "serum.diabetes.benefits",
    category: "diabetes",
    duration: "45-60",
    price: "$120 - $180",
    color: "from-indigo-400 to-blue-400",
  },
  {
    id: "bones",
    nameKey: "serum.bones.name",
    descKey: "serum.bones.desc",
    ingredientsKey: "serum.bones.ingredients",
    benefitsKey: "serum.bones.benefits",
    category: "bones",
    duration: "45-60",
    price: "$130 - $180",
    color: "from-stone-400 to-amber-400",
  },
  {
    id: "immune",
    nameKey: "serum.immune.name",
    descKey: "serum.immune.desc",
    ingredientsKey: "serum.immune.ingredients",
    benefitsKey: "serum.immune.benefits",
    category: "immune",
    duration: "30-45",
    price: "$90 - $140",
    color: "from-emerald-400 to-green-400",
  },
  {
    id: "beauty",
    nameKey: "serum.beauty.name",
    descKey: "serum.beauty.desc",
    ingredientsKey: "serum.beauty.ingredients",
    benefitsKey: "serum.beauty.benefits",
    category: "beauty",
    duration: "45-60",
    price: "$150 - $220",
    color: "from-pink-400 to-rose-400",
  },
  {
    id: "detox",
    nameKey: "serum.detox.name",
    descKey: "serum.detox.desc",
    ingredientsKey: "serum.detox.ingredients",
    benefitsKey: "serum.detox.benefits",
    category: "detox",
    duration: "45-60",
    price: "$120 - $170",
    color: "from-lime-400 to-emerald-400",
  },
  {
    id: "sports",
    nameKey: "serum.sports.name",
    descKey: "serum.sports.desc",
    ingredientsKey: "serum.sports.ingredients",
    benefitsKey: "serum.sports.benefits",
    category: "sports",
    duration: "45-60",
    price: "$130 - $190",
    color: "from-red-400 to-orange-400",
  },
]

export function SerumsSection() {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all")
  const [hoveredSerum, setHoveredSerum] = useState<string | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const filteredSerums =
    activeCategory === "all"
      ? serums
      : serums.filter((s) => s.category === activeCategory)

  return (
    <section
      id="serums"
      className="py-20 md:py-32 bg-white"
      ref={ref}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-primary-blue font-semibold text-sm uppercase tracking-wider mb-4">
            Tratamientos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {t("serums.title")}
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat.key
                  ? "bg-primary-blue text-white shadow-lg shadow-primary-blue/25"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {t(cat.labelKey)}
            </motion.button>
          ))}
        </motion.div>

        {/* Serums Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSerums.map((serum, index) => (
              <motion.div
                key={serum.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onHoverStart={() => setHoveredSerum(serum.id)}
                onHoverEnd={() => setHoveredSerum(null)}
                className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500"
              >
                {/* Gradient header */}
                <div className={cn("h-2 bg-gradient-to-r", serum.color)} />

                <div className="p-6">
                  {/* Icon */}
                  <motion.div
                    animate={{
                      rotate: hoveredSerum === serum.id ? 360 : 0,
                    }}
                    transition={{ duration: 0.6 }}
                    className={cn(
                      "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4",
                      serum.color
                    )}
                  >
                    <FlaskConical className="w-6 h-6 text-white" />
                  </motion.div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-blue transition-colors">
                    {t(serum.nameKey)}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {t(serum.descKey)}
                  </p>

                  {/* Duration & Price */}
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{serum.duration} {t("serums.minutes")}</span>
                    </div>
                    <div className="flex items-center gap-1 text-primary-green font-semibold">
                      <DollarSign className="w-4 h-4" />
                      <span>{serum.price}</span>
                    </div>
                  </div>

                  {/* Expandable content */}
                  <AnimatePresence>
                    {hoveredSerum === serum.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-t border-gray-100 space-y-3">
                          <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-1">
                              {t("serums.ingredients")}
                            </p>
                            <p className="text-sm text-gray-600">
                              {t(serum.ingredientsKey)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-1">
                              {t("serums.benefits")}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {t(serum.benefitsKey)
                                .split(", ")
                                .map((benefit, i) => (
                                  <span
                                    key={i}
                                    className="inline-flex items-center gap-1 text-xs bg-primary-green/10 text-primary-green px-2 py-1 rounded-full"
                                  >
                                    <CheckCircle2 className="w-3 h-3" />
                                    {benefit}
                                  </span>
                                ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredSerum === serum.id ? 1 : 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent pointer-events-none"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
