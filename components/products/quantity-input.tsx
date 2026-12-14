'use client'

import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { MAX_BAGS_PER_LINE } from '@/lib/schemas'
import { cn } from '@/lib/utils'

type Props = {
  value: number
  onChange: (value: number) => void
  label: string
  size?: 'sm' | 'md'
  className?: string
}

export function QuantityInput({ value, onChange, label, size = 'md', className }: Props) {
  const [draft, setDraft] = useState<string | null>(null)

  const commit = (raw: string) => {
    const n = Number.parseInt(raw.replace(/[^\d]/g, ''), 10)
    onChange(Number.isFinite(n) && n > 0 ? Math.min(n, MAX_BAGS_PER_LINE) : 1)
    setDraft(null)
  }

  const btn = cn(
    'flex items-center justify-center text-foreground/70 transition-colors hover:bg-secondary hover:text-primary disabled:opacity-40',
    size === 'sm' ? 'size-8' : 'size-10',
  )

  return (
    <div
      className={cn(
        'inline-flex items-center overflow-hidden rounded-md border border-input bg-card',
        className,
      )}
    >
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label={`Decrease ${label}`}
      >
        <Minus className="size-4" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label}
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            commit(e.currentTarget.value)
          }
        }}
        className={cn(
          'w-full min-w-0 border-x border-input bg-transparent text-center font-mono font-semibold tabular-nums outline-none focus-visible:bg-secondary',
          size === 'sm' ? 'h-8 text-sm' : 'h-10 text-base',
        )}
      />
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.min(MAX_BAGS_PER_LINE, value + 1))}
        aria-label={`Increase ${label}`}
      >
        <Plus className="size-4" />
      </button>
    </div>
  )
}
