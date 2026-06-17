'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/hooks/useLanguage'
import en from '@/lib/locales/en.json'
import fa from '@/lib/locales/fa.json'

const translations = { en, fa }

interface PortfolioCardProps {
  title: string
  icon: string
  link: string
}

export default function PortfolioCard({ title, icon, link }: PortfolioCardProps) {
  const { language } = useLanguage()
  const { isRTL } = useLanguage()

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className={`relative group overflow-hidden rounded-2xl bg-gradient-to-br from-mirro-primary/20 to-mirro-secondary/20 p-6 border border-mirro-primary/30 hover:border-mirro-primary/60 transition-all backdrop-blur-sm ${
        isRTL ? 'rtl' : 'ltr'
      }`}
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-mirro-primary/0 to-mirro-accent/0 group-hover:from-mirro-primary/20 group-hover:to-mirro-accent/20 transition-all"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        <span className="text-4xl">{icon}</span>
        <h3 className="text-lg font-semibold text-gray-100 text-center">{title}</h3>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="text-xs text-mirro-primary font-medium uppercase tracking-wider"
        >
          View More →
        </motion.div>
      </div>

      {/* Corner accent */}
      <motion.div
        className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-mirro-primary/20 to-transparent rounded-full blur-2xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.a>
  )
}
