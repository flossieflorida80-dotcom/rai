import { z } from 'zod'
import { products } from './products'

export const KENYA_COUNTIES = [
  'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 'Garissa', 'Homa Bay', 'Isiolo',
  'Kajiado', 'Kakamega', 'Kericho', 'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui',
  'Kwale', 'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit', 'Meru', 'Migori',
  'Mombasa', "Murang'a", 'Nairobi', 'Nakuru', 'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri',
  'Samburu', 'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia', 'Turkana',
  'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot',
] as const

export const DELIVERY_TYPES = {
  collection: 'Customer Collection',
  site: 'Delivery to Site',
  bulk: 'Bulk Delivery / Request Logistics Support',
} as const

export type DeliveryType = keyof typeof DELIVERY_TYPES

/** Upper bound protects the API from absurd values while allowing very large orders. */
export const MAX_BAGS_PER_LINE = 1_000_000

const productSlugs = products.map((p) => p.slug) as [string, ...string[]]

const phone = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .regex(/^(\+?254|0)?[17]\d{8}$/, 'Enter a valid Kenyan phone number, e.g. 0712 345 678')

const text = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`)

const optionalText = (max: number) => z.string().trim().max(max, 'Too long').optional().default('')

export const customerSchema = z.object({
  fullName: text('Full name', 120).min(2, 'Enter your full name'),
  companyName: optionalText(160),
  phone,
  email: z.string().trim().min(1, 'Email address is required').email('Enter a valid email address').max(160),
  county: z.enum(KENYA_COUNTIES, { message: 'Select a county' }),
  town: text('Town', 100),
  deliveryLocation: text('Delivery location', 160),
  deliveryAddress: text('Delivery address', 400),
  deliveryType: z.enum(['collection', 'site', 'bulk'], { message: 'Select a delivery option' }),
  notes: optionalText(1500),
  taxPin: z
    .string()
    .trim()
    .toUpperCase()
    .refine((v) => v === '' || /^[AP]\d{9}[A-Z]$/.test(v), 'KRA PIN format: A123456789B')
    .optional()
    .default(''),
})

export const orderItemSchema = z.object({
  slug: z.enum(productSlugs),
  quantity: z
    .number({ message: 'Quantity must be a number' })
    .int('Quantity must be a whole number of bags')
    .min(1, 'Minimum is 1 bag')
    .max(MAX_BAGS_PER_LINE, 'Quantity is too large — please use the bulk order form'),
})

export const orderSchema = z.object({
  customer: customerSchema,
  items: z
    .array(orderItemSchema)
    .min(1, 'Your cart is empty')
    .max(20)
    .refine((items) => new Set(items.map((i) => i.slug)).size === items.length, 'Duplicate products in order'),
  website: z.string().max(0).optional(),
})

export type CustomerInput = z.input<typeof customerSchema>
export type Customer = z.output<typeof customerSchema>
export type OrderInput = z.input<typeof orderSchema>

export const bulkSchema = z.object({
  companyName: text('Company name', 160),
  contactPerson: text('Contact person', 120),
  phone,
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address').max(160),
  productType: z.enum([...productSlugs, 'mixed'] as [string, ...string[]], { message: 'Select a product' }),
  quantity: z
    .number({ message: 'Enter an estimated quantity' })
    .int('Use a whole number')
    .min(1, 'Enter an estimated quantity')
    .max(100_000_000, 'Quantity is too large'),
  quantityUnit: z.enum(['bags', 'tonnes']),
  projectLocation: text('Project location', 200),
  deliveryRequirements: text('Delivery requirements', 1000),
  additionalInfo: optionalText(2000),
  website: z.string().max(0).optional(),
})

export type BulkInput = z.input<typeof bulkSchema>

export const contactSchema = z.object({
  name: text('Name', 120),
  phone,
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address').max(160),
  subject: text('Subject', 160),
  message: text('Message', 3000).min(10, 'Please write a little more detail'),
  website: z.string().max(0).optional(),
})

export type ContactInput = z.input<typeof contactSchema>
