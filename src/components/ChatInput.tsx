'use client'

import React from 'react'
import { FiSend } from 'react-icons/fi'

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled?: boolean
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
}: ChatInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div className="flex gap-3 items-end">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Ask about my experience, skills, or background..."
        disabled={disabled}
        rows={1}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none resize-none bg-white text-gray-900 placeholder-gray-500 disabled:bg-gray-100 disabled:text-gray-500 transition-all duration-200"
      />
      <button
        onClick={onSend}
        disabled={disabled || !value.trim()}
        className="p-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white transition-colors duration-200 flex items-center justify-center flex-shrink-0"
        title="Send message (Enter to send)"
      >
        <FiSend className="w-5 h-5" />
      </button>
    </div>
  )
}
