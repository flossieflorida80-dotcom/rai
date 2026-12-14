import { cn } from './utils'

type Variant = 'primary' | 'gold' | 'outline' | 'outline-light' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  gold: 'bg-gold text-gold-foreground hover:bg-gold/90',
  outline: 'border border-foreground/20 bg-card text-foreground hover:border-foreground/40 hover:bg-secondary',
  'outline-light':
    'border border-primary-foreground/35 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10',
  ghost: 'text-foreground hover:bg-secondary',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

export function cta(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4',
    variants[variant],
    sizes[size],
    className,
  )
}

export const fieldClass =
  'h-11 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/15 aria-invalid:border-destructive aria-invalid:ring-destructive/15'

export const eyebrow = 'font-mono text-xs font-medium uppercase tracking-[0.2em]'
