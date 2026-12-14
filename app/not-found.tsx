import Link from 'next/link'
import { cta } from '@/lib/ui'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-28 text-center">
      <p className="font-mono text-sm tracking-widest text-primary uppercase">404</p>
      <h1 className="text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="flex gap-3">
        <Link href="/" className={cta('primary')}>
          Go home
        </Link>
        <Link href="/products" className={cta('outline')}>
          View products
        </Link>
      </div>
    </div>
  )
}
