'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/hooks/useLanguage'
import en from '@/lib/locales/en.json'
import fa from '@/lib/locales/fa.json'

const translations = { en, fa }

interface CollaborationShowcaseProps {
  type: 'clients' | 'partners' | 'testimonials'
}

export default function CollaborationShowcase({ type }: CollaborationShowcaseProps) {
  const { language, isRTL } = useLanguage()
  const t = translations[language].collaborations

  const clients = [
    { name: 'Tech Startup A', logo: '🚀' },
    { name: 'Design Agency B', logo: '🎨' },
    { name: 'Fashion Brand C', logo: '👗' },
    { name: 'Food Company D', logo: '🍽️' },
  ]

  const partners = [
    { name: 'Creative Network', logo: '🌐' },
    { name: 'Digital Studios', logo: '💻' },
    { name: 'Brand Partners', logo: '🏆' },
  ]

  const testimonials = [
    { text: 'MIRRO transformed our brand identity perfectly!', author: 'CEO, TechCorp', avatar: '👔' },
    { text: 'The design quality is exceptional and timely.', author: 'Manager, Design Co', avatar: '🎯' },
    { text: 'Best creative team we have worked with!', author: 'Owner, Fashion Hub', avatar: '✨' },
  ]

  const dataMap = {
    clients,
    partners,
    testimonials,
  }

  const data = dataMap[type]

  return (
    <div className={`space-y-4 pb-24 ${ isRTL ? 'rtl' : 'ltr' }`}>
      {data.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-mirro-primary/10 to-mirro-secondary/10 rounded-2xl p-4 border border-mirro-primary/20 hover:border-mirro-primary/50 transition-all cursor-pointer"
        >
          {type === 'testimonials' ? (
            <div className="space-y-2">
              <p className="text-gray-100 italic">\"{ (item as any).text }\"</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{ (item as any).avatar }</span>
                <p className="text-sm text-mirro-primary font-medium">{ (item as any).author }</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-4xl">{ (item as any).logo }</span>
              <h3 className="text-lg font-semibold text-gray-100">{ (item as any).name }</h3>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  )
}
