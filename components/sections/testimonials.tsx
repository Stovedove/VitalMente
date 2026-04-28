"use client"

import { useRef, useCallback } from "react"
import { motion, useInView } from "framer-motion"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage, type Language } from "@/lib/language-context"

interface Testimonial {
  id: number
  name: string
  condition: Record<Language, string>
  text: Record<Language, string>
  rating: number
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "María González",
    condition: {
      es: "Fatiga Crónica",
      en: "Chronic Fatigue",
      ru: "Хроническая усталость",
    },
    text: {
      es: "Después de varias sesiones de sueroterapia, mi energía ha aumentado significativamente. Me siento revitalizada y puedo disfrutar más de mi día a día.",
      en: "After several IV therapy sessions, my energy has increased significantly. I feel revitalized and can enjoy my daily life more.",
      ru: "После нескольких сеансов сывороточной терапии моя энергия значительно увеличилась. Я чувствую себя обновленной и могу больше наслаждаться повседневной жизнью.",
    },
    rating: 5,
    avatar: "MG",
  },
  {
    id: 2,
    name: "Carlos Ruiz",
    condition: {
      es: "Deportista",
      en: "Athlete",
      ru: "Спортсмен",
    },
    text: {
      es: "Como deportista profesional, la recuperación es clave. La sueroterapia me ha ayudado a reducir el tiempo de recuperación y mantener mi rendimiento.",
      en: "As a professional athlete, recovery is key. IV therapy has helped me reduce recovery time and maintain my performance.",
      ru: "Как профессиональный спортсмен, восстановление — это ключ. Сывороточная терапия помогла мне сократить время восстановления и поддерживать мою производительность.",
    },
    rating: 5,
    avatar: "CR",
  },
  {
    id: 3,
    name: "Ana Petrova",
    condition: {
      es: "Diabetes Tipo 2",
      en: "Type 2 Diabetes",
      ru: "Диабет 2 типа",
    },
    text: {
      es: "El suero para diabetes ha sido un complemento excelente a mi tratamiento. He notado mejoras en mis niveles de energía y bienestar general.",
      en: "The diabetes serum has been an excellent complement to my treatment. I have noticed improvements in my energy levels and overall well-being.",
      ru: "Сыворотка для диабета стала отличным дополнением к моему лечению. Я заметила улучшения в уровне энергии и общем самочувствии.",
    },
    rating: 5,
    avatar: "AP",
  },
  {
    id: 4,
    name: "Roberto Torres",
    condition: {
      es: "Problemas Articulares",
      en: "Joint Problems",
      ru: "Проблемы с суставами",
    },
    text: {
      es: "Mis dolores articulares han disminuido considerablemente. El suero de fortaleza ósea ha sido una excelente adición a mi plan de tratamiento.",
      en: "My joint pain has decreased considerably. The bone strength serum has been an excellent addition to my treatment plan.",
      ru: "Мои боли в суставах значительно уменьшились. Сыворотка для укрепления костей стала отличным дополнением к моему плану лечения.",
    },
    rating: 5,
    avatar: "RT",
  },
  {
    id: 5,
    name: "Elena Smith",
    condition: {
      es: "Anti-aging",
      en: "Anti-aging",
      ru: "Анти-эйджинг",
    },
    text: {
      es: "Mi piel luce más radiante y me siento con más vitalidad. El tratamiento de belleza ha superado mis expectativas.",
      en: "My skin looks more radiant and I feel more vitality. The beauty treatment has exceeded my expectations.",
      ru: "Моя кожа выглядит более сияющей, и я чувствую больше жизненной силы. Процедура красоты превзошла мои ожидания.",
    },
    rating: 5,
    avatar: "ES",
  },
]

export function TestimonialsSection() {
  const { t, language } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
    },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  )

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-gradient-to-br from-primary-blue/5 via-white to-primary-green/5"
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
          <span className="inline-block text-primary-green font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {t("testimonials.title")}
          </h2>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-4"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col">
                    {/* Quote icon */}
                    <Quote className="w-8 h-8 text-primary-blue/20 mb-4" />

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                      &ldquo;{testimonial.text[language]}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-blue to-primary-green flex items-center justify-center text-white font-bold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-primary-blue">
                          {testimonial.condition[language]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-gray-200 hover:bg-primary-blue hover:text-white hover:border-primary-blue"
              onClick={scrollPrev}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-gray-200 hover:bg-primary-blue hover:text-white hover:border-primary-blue"
              onClick={scrollNext}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
