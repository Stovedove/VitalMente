"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function WhatsAppButton() {
  const { language } = useLanguage()
  const [isTooltipVisible, setIsTooltipVisible] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Show button after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Show tooltip periodically
  useEffect(() => {
    if (!isVisible) return

    const interval = setInterval(() => {
      setIsTooltipVisible(true)
      setTimeout(() => setIsTooltipVisible(false), 5000)
    }, 30000)

    // Show tooltip on first load
    const timeout = setTimeout(() => {
      setIsTooltipVisible(true)
      setTimeout(() => setIsTooltipVisible(false), 5000)
    }, 5000)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [isVisible])

  const tooltipText = {
    es: "¿Necesitas ayuda? Escríbenos",
    en: "Need help? Message us",
    ru: "Нужна помощь? Напишите нам",
  }

  const phoneNumber = "15551234567" // Replace with actual number
  const message = encodeURIComponent(
    language === "es"
      ? "Hola, me gustaría obtener información sobre la sueroterapia."
      : language === "en"
      ? "Hello, I would like to get information about IV therapy."
      : "Здравствуйте, я хотел бы получить информацию о сывороточной терапии."
  )

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {isTooltipVisible && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap"
              >
                <div className="bg-white rounded-lg shadow-lg px-4 py-2 flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">
                    {tooltipText[language]}
                  </span>
                  <button
                    onClick={() => setIsTooltipVisible(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {/* Arrow */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-0 h-0 border-y-8 border-y-transparent border-l-8 border-l-white" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative block"
          >
            {/* Pulse animation */}
            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25" />
            
            {/* Button */}
            <div className="relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-colors">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
