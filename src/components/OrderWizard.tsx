'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useLanguage } from '@/hooks/useLanguage'
import { useTelegramWebApp, useHapticFeedback } from '@/hooks/useTelegramWebApp'
import en from '@/lib/locales/en.json'
import fa from '@/lib/locales/fa.json'

const translations = { en, fa }

interface OrderWizardProps {
  onClose: () => void
}

interface ProjectBrief {
  projectType: string
  description: string
  links: string
  style: string
  budget: string
  deadline: string
  priority: string
}

export default function OrderWizard({ onClose }: OrderWizardProps) {
  const { language, isRTL } = useLanguage()
  const t = translations[language].order
  const { webApp } = useTelegramWebApp()
  const haptic = useHapticFeedback()

  const [step, setStep] = useState(1)
  const [brief, setBrief] = useState<Partial<ProjectBrief>>({})

  const projectTypes = [
    { value: 'branding', label: translations[language].portfolio.branding },
    { value: 'packaging', label: translations[language].portfolio.packaging },
    { value: 'digital', label: translations[language].portfolio.digital },
    { value: 'illustration', label: translations[language].portfolio.illustration },
    { value: 'motion', label: translations[language].portfolio.motion },
    { value: 'ui_ux', label: translations[language].portfolio.ui_ux },
  ]

  const designStyles = ['Minimalist', 'Bold', 'Elegant', 'Playful', 'Abstract', 'Vintage']

  const handleNext = () => {
    haptic.impact('light')
    if (step < 6) setStep(step + 1)
  }

  const handlePrev = () => {
    haptic.impact('light')
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = async () => {
    haptic.notification('success')

    // Generate project brief text
    const briefText = `
📋 PROJECT BRIEF FROM MIRRO APP

🎯 Project Type: ${brief.projectType}
📝 Description: ${brief.description}
🔗 References: ${brief.links}
🎨 Style Preference: ${brief.style}
💰 Budget: ${brief.budget}
📅 Deadline: ${brief.deadline}
⚡ Priority: ${brief.priority}

Generated: ${new Date().toLocaleString()}
    `.trim()

    // Send via Telegram
    if (webApp) {
      webApp.sendData(briefText)
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(briefText)
      alert('Brief copied to clipboard!')
    }

    onClose()
  }

  const updateBrief = (field: keyof ProjectBrief, value: string) => {
    setBrief((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end"
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 500 }}
        animate={{ y: 0 }}
        exit={{ y: 500 }}
        className={`w-full bg-mirro-darker border-t border-mirro-primary/30 rounded-t-3xl p-6 max-h-screen overflow-y-auto ${
          isRTL ? 'rtl' : 'ltr'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-mirro-primary to-mirro-accent">
            {t.title}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 text-2xl"
          >
            ✕
          </button>
        </div>

        {/* Progress indicator */}
        <div className="flex gap-1 mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              animate={{ scaleX: i <= step ? 1 : 0.3 }}
              className={`h-1 flex-1 rounded-full ${
                i <= step ? 'bg-gradient-to-r from-mirro-primary to-mirro-accent' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4 mb-8"
          >
            {step === 1 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-100">{t.projectType}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {projectTypes.map((type) => (
                    <motion.button
                      key={type.value}
                      onClick={() => updateBrief('projectType', type.value)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-3 rounded-xl font-medium transition-all ${
                        brief.projectType === type.value
                          ? 'bg-mirro-primary text-white'
                          : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                      }`}
                    >
                      {type.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-100">{t.description}</h3>
                <textarea
                  placeholder={t.description}
                  value={brief.description || ''}
                  onChange={(e) => updateBrief('description', e.target.value)}
                  className="w-full bg-gray-800 text-gray-100 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-mirro-primary resize-none"
                  rows={5}
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-100">{t.links}</h3>
                <textarea
                  placeholder={t.links}
                  value={brief.links || ''}
                  onChange={(e) => updateBrief('links', e.target.value)}
                  className="w-full bg-gray-800 text-gray-100 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-mirro-primary resize-none"
                  rows={4}
                />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-100">{t.style}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {designStyles.map((style) => (
                    <motion.button
                      key={style}
                      onClick={() => updateBrief('style', style)}
                      whileHover={{ scale: 1.05 }}
                      className={`p-3 rounded-xl font-medium transition-all ${
                        brief.style === style
                          ? 'bg-mirro-secondary text-white'
                          : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                      }`}
                    >
                      {style}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-100">{t.budget}</h3>
                <input
                  type="text"
                  placeholder="e.g., $1000 - $5000"
                  value={brief.budget || ''}
                  onChange={(e) => updateBrief('budget', e.target.value)}
                  className="w-full bg-gray-800 text-gray-100 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-mirro-primary"
                />
                <input
                  type="text"
                  placeholder="e.g., 2 weeks"
                  value={brief.deadline || ''}
                  onChange={(e) => updateBrief('deadline', e.target.value)}
                  className="w-full bg-gray-800 text-gray-100 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-mirro-primary"
                />
                <select
                  value={brief.priority || 'medium'}
                  onChange={(e) => updateBrief('priority', e.target.value)}
                  className="w-full bg-gray-800 text-gray-100 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-mirro-primary"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-100">{t.review}</h3>
                <div className="bg-gray-800/50 rounded-xl p-4 space-y-2 text-sm text-gray-300">
                  <p><span className="text-mirro-primary">📌 Type:</span> {brief.projectType}</p>
                  <p><span className="text-mirro-primary">📝 Description:</span> {brief.description?.substring(0, 50)}...</p>
                  <p><span className="text-mirro-primary">🎨 Style:</span> {brief.style}</p>
                  <p><span className="text-mirro-primary">💰 Budget:</span> {brief.budget}</p>
                  <p><span className="text-mirro-primary">📅 Deadline:</span> {brief.deadline}</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex gap-3">
          {step > 1 && (
            <motion.button
              onClick={handlePrev}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-3 rounded-xl bg-gray-800 text-gray-100 font-medium hover:bg-gray-700 transition-colors"
            >
              {t.back}
            </motion.button>
          )}
          <motion.button
            onClick={step === 6 ? handleSubmit : handleNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-mirro-primary to-mirro-accent text-white font-semibold hover:shadow-lg hover:shadow-mirro-primary/50 transition-all"
          >
            {step === 6 ? t.submit : t.next}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
