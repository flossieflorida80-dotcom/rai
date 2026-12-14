import type { ReactNode } from 'react'

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
      <h1 className="text-balance text-4xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-2 font-mono text-xs tracking-wider text-muted-foreground uppercase">Last updated {updated}</p>
      <div className="mt-10 flex flex-col gap-6 leading-relaxed text-foreground/85 [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
        {children}
      </div>
    </div>
  )
}
