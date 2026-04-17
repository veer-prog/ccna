'use client'

import { useState, useEffect } from 'react'
import { useTheme } from '@/app/theme-context'

interface NotesDisplayProps {
  content: string
  title: string
}

export function NotesDisplay({ content, title }: NotesDisplayProps) {
  const [mounted, setMounted] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return <div className="flex-1" />

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      <div
        className="sticky top-0 z-10 px-8 py-6 border-b"
        style={{
          backgroundColor: 'var(--theme-card)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <h1
          className="text-3xl font-bold"
          style={{ color: 'var(--theme-text)' }}
        >
          {title}
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div
          className="prose prose-sm max-w-none p-8"
          style={{
            backgroundColor: 'var(--theme-bg)',
            color: 'var(--theme-text)',
          }}
        >
          <div className="whitespace-pre-wrap leading-relaxed font-serif text-base">
            {content.split('\n').map((line, index) => {
              // Handle section headers (lines that end with underscores)
              if (line.match(/_{3,}/)) {
                return (
                  <div
                    key={index}
                    className="my-6"
                    style={{
                      borderTopWidth: '2px',
                      borderColor: 'var(--theme-border)',
                    }}
                  />
                )
              }

              // Handle bold items and main text
              return (
                <div key={index} className="my-2">
                  {line.includes('•') ? (
                    <div
                      className="ml-4 my-1"
                      style={{ color: 'var(--theme-text)' }}
                    >
                      {line}
                    </div>
                  ) : line.trim().length === 0 ? (
                    <div className="h-2" />
                  ) : (
                    <p
                      className="my-1"
                      style={{ color: 'var(--theme-text)' }}
                    >
                      {line}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
