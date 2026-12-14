'use client'

import { ArrowUp, MessageCircle, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { company, whatsappLink } from '@/lib/site'

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 md:right-6 md:bottom-6">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md hover:text-primary"
          aria-label="Back to top"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
      <a
        href={`tel:${company.phoneE164}`}
        className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
        aria-label={`Call Rai Cement on ${company.phoneDisplay}`}
      >
        <Phone className="size-5" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center gap-2 rounded-full bg-gold pr-5 pl-4 font-semibold text-gold-foreground shadow-lg hover:bg-gold/90"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        <span className="text-sm">WhatsApp</span>
      </a>
    </div>
  )
}
