import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { products } from '@/lib/products'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Technical Information — DUMU Cement Grades',
  description:
    'Compare DUMU 32.5N, DUMU ULTRA 42.5 and DUMU ULTRA PLUS 42.5: cement type, strength class, packaging and recommended applications.',
  alternates: { canonical: '/technical' },
}

const guidance = [
  {
    q: 'What do 32.5N and 42.5N mean?',
    a: 'Under EAS 18-1, the number is the strength class — the minimum standard compressive strength in MPa at 28 days. “N” denotes normal early strength. Higher classes suit structural and heavy-duty applications.',
  },
  {
    q: 'Which grade should I choose?',
    a: 'DUMU 32.5N suits plastering, masonry and general residential work. DUMU ULTRA 42.5 suits foundations, columns and load-bearing structures. DUMU ULTRA PLUS 42.5 suits bridges, dams and heavy infrastructure. Always follow your engineer’s specification.',
  },
  {
    q: 'How should cement bags be stored on site?',
    a: 'Keep bags dry and off the ground on pallets or boards, stacked close together under cover and away from walls. Use older stock first.',
  },
  {
    q: 'Where can I get test certificates or data sheets?',
    a: 'Contact our sales team with your project details and we will share the available technical documentation for your chosen grade.',
  },
]

export default function TechnicalPage() {
  return (
    <>
      <PageHero
        kicker="Technical Information"
        title="Grade comparison and guidance."
        description={`All DUMU grades are produced to East African Standard ${company.standard}.`}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <h2 className="text-2xl font-bold">Product comparison</h2>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-semibold">
                  Property
                </th>
                {products.map((p) => (
                  <th key={p.slug} scope="col" className="px-5 py-3.5 font-semibold">
                    <Link href={`/products/${p.slug}`} className="hover:text-gold">
                      {p.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ['Cement type', (p: (typeof products)[number]) => p.cementType],
                ['Strength class', (p: (typeof products)[number]) => p.strengthClass],
                ['Category', (p: (typeof products)[number]) => p.categoryLabel],
                ['Packaging', (p: (typeof products)[number]) => p.packaging],
                ['Key properties', (p: (typeof products)[number]) => p.highlights.join(', ')],
                ['Typical applications', (p: (typeof products)[number]) => p.applications.join(', ')],
              ].map(([label, get]) => (
                <tr key={label as string}>
                  <th scope="row" className="bg-secondary/50 px-5 py-3.5 font-semibold">
                    {label as string}
                  </th>
                  {products.map((p) => (
                    <td key={p.slug} className="px-5 py-3.5 leading-relaxed">
                      {(get as (p: (typeof products)[number]) => string)(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-16 text-2xl font-bold">Guidance</h2>
        <Accordion className="mt-6 rounded-lg border border-border bg-card px-5">
          {guidance.map((g) => (
            <AccordionItem key={g.q} value={g.q}>
              <AccordionTrigger className="py-4 text-base font-semibold">{g.q}</AccordionTrigger>
              <AccordionContent className="pb-4 leading-relaxed text-muted-foreground">{g.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  )
}
