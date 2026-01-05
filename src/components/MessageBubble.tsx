'use client'

import React from 'react'

interface MessageBubbleProps {
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function MessageBubble({
  type,
  content,
  timestamp,
}: MessageBubbleProps) {
  const isUser = type === 'user'
  const formattedTime = timestamp.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xl lg:max-w-2xl ${
          isUser
            ? 'bg-blue-600 text-white rounded-3xl rounded-tr-none'
            : 'bg-gray-100 text-gray-900 rounded-3xl rounded-tl-none'
        } px-5 py-3 shadow-sm`}
      >
        <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
          {content}
        </p>
        <p
          className={`text-xs mt-2 ${
            isUser ? 'text-blue-200' : 'text-gray-600'
          }`}
        >
          {formattedTime}
        </p>
      </div>
    </div>
  )
}
