"use client"

import { useState } from "react"
import { QuoteFormModal } from "@/components/quote-form-modal"

export function QuoteButtonInline() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group/btn px-6 py-3 gradient-brand rounded-lg text-[11px] text-white uppercase tracking-[0.3em] font-light transition hover:scale-[1.02]"
      >
        Quote
      </button>
      <QuoteFormModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}

