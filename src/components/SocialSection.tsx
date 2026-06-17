'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/hooks/useLanguage'
import { useTelegramWebApp } from '@/hooks/useTelegramWebApp'
import en from '@/lib/locales/en.json'
import fa from '@/lib/locales/fa.json'

const translations = { en, fa }

export default function SocialSection() {
  const { language, isRTL } = useLanguage()
  const t = translations[language].social
  const { webApp } = useTelegramWebApp()

  const socials = [
    {
      id: 'instagram',
      label: t.instagram,
      icon: '📸',
      color: 'from-pink-500 to-purple-500',
      url: 'https://instagram.com/mirro_studio',
    },
    {
      id: 'channel',
      label: t.telegramChannel,
      icon: '📢',
      color: 'from-mirro-primary to-blue-400',
      url: 'https://t.me/mirro_channel',
    },
    {
      id: 'group',
      label: t.telegramGroup,
      icon: '👥',
      color: 'from-mirro-secondary to-indigo-500',
      url: 'https://t.me/mirro_group',
    },
  ]

  const handleClick = (url: string) => {
    if (webApp) {
      webApp.openLink(url, true)
    } else {
      window.open(url, '_blank')
    }
  }

  return (
    <div className={`space-y-4 pb-24 ${ isRTL ? 'rtl' : 'ltr' }`}>
      {socials.map((social, index) => (
        <motion.button
          key={social.id}
          onClick={() => handleClick(social.url)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full py-4 rounded-2xl bg-gradient-to-r ${social.color} text-white font-semibold flex items-center justify-center gap-3 transition-all hover:shadow-lg`}
        >
          <span className="text-2xl">{social.icon}</span>
          {social.label}
        </motion.button>
      ))}
    </div>
  )
}
