'use client'

import React from 'react'
import { FiLayers } from 'react-icons/fi'

interface WelcomeCardProps {
  onSuggestClick: (suggestion: string) => void
}

const SUGGESTIONS = [
  'What are your key skills?',
  'Tell me about your experience',
  'What is your education background?',
  'How can I improve my career prospects?',
]

export default function WelcomeCard({ onSuggestClick }: WelcomeCardProps) {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-100">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center flex-shrink-0">
            <FiLayers className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to Your Resume Assistant
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I'm here to help you explore your professional profile, discuss your
              skills and experience, and answer any questions about your career
              journey. Start by clicking on a suggestion below or ask your own question.
            </p>
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Popular questions to ask:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SUGGESTIONS.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestClick(suggestion)}
              className="p-4 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 hover:border-blue-300 transition-all duration-200 text-left group"
            >
              <p className="text-sm font-medium text-blue-900 group-hover:text-blue-700">
                {suggestion}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
