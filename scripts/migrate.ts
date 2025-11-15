/**
 * Migration script to import data from seed.json to Firestore
 * Run with: npm run migrate
 */

import * as admin from 'firebase-admin'
import * as fs from 'fs'
import * as path from 'path'

// Initialize Firebase Admin
const serviceAccountPath = process.env.FIREBASE_ADMIN_KEY_PATH
if (!serviceAccountPath) {
  console.error('FIREBASE_ADMIN_KEY_PATH environment variable is required')
  process.exit(1)
}

const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf-8'))

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
})

const db = admin.firestore()

interface SeedCompany {
  name: string
  description: string
  logo_url?: string
  products?: SeedProduct[]
}

interface SeedProduct {
  name: string
  tagline: string
  value_propositions: string
  description: string
  supported_products: string
  pricing_model: string
  customers: string
  contact_person: string
  contact_email: string
  contact_phone: string
  company: string
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

async function migrateData() {
  try {
    console.log('Starting migration...')

    // Read seed.json
    const seedPath = path.join(process.cwd(), 'data', 'seed.json')
    if (!fs.existsSync(seedPath)) {
      // Try alternate path
      const altPath = path.join(process.cwd(), '../solex-products-catalog/data/seed.json')
      if (!fs.existsSync(altPath)) {
        throw new Error(`seed.json not found at ${seedPath} or ${altPath}`)
      }
    }

    const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf-8'))
    const companies = seedData.companies || {}
    const products = seedData.products || []

    // Migrate companies
    console.log('\nMigrating companies...')
    const companyMap: Record<string, string> = {}

    for (const companyName in companies) {
      const company = companies[companyName] as SeedCompany
      const companySlug = slugify(company.name)

      const companyDoc = {
        slug: companySlug,
        name: company.name,
        description: company.description,
        logo_url: company.logo_url || '',
        website_url: '',
        linkedin: '',
        twitter: '',
        youtube: '',
        contact_email: '',
        contact_phone: '',
        founded_year: new Date().getFullYear(),
        headquarters: '',
        created_at: admin.firestore.Timestamp.now(),
        updated_at: admin.firestore.Timestamp.now(),
      }

      const docRef = await db.collection('companies').add(companyDoc)
      companyMap[company.name] = docRef.id

      console.log(`✓ Created company: ${company.name} (${docRef.id})`)
    }

    // Migrate products
    console.log('\nMigrating products...')
    for (const product of products) {
      const productSlug = slugify(product.name)
      const companyId = companyMap[product.company]

      if (!companyId) {
        console.warn(`⚠ Skipping product "${product.name}" - company not found: ${product.company}`)
        continue
      }

      // Parse value propositions from newline-separated string
      const valueProps = product.value_propositions
        .split('\n')
        .map(v => v.trim())
        .filter(v => v.length > 0)

      // Parse supported products from comma-separated string
      const supportedProds = product.supported_products
        .split(',')
        .map(v => v.trim())
        .filter(v => v.length > 0)

      // Parse customers from comma-separated string
      const customerList = product.customers
        .split(',')
        .map(v => v.trim())
        .filter(v => v.length > 0)

      const productDoc = {
        slug: productSlug,
        company_id: companyId,
        company_name: product.company,
        name: product.name,
        tagline: product.tagline,
        description: product.description,
        value_propositions: valueProps,
        supported_products: supportedProds,
        pricing_model: product.pricing_model,
        customers: customerList,
        contact_person: product.contact_person || '',
        contact_email: product.contact_email || '',
        contact_phone: product.contact_phone || '',
        images: [],
        video_url: '',
        featured_image: '',
        categories: [],
        status: 'published' as const,
        created_at: admin.firestore.Timestamp.now(),
        updated_at: admin.firestore.Timestamp.now(),
      }

      const docRef = await db.collection('products').add(productDoc)
      console.log(`✓ Created product: ${product.name} (${docRef.id})`)
    }

    console.log('\n✅ Migration completed successfully!')
    console.log(`\nSummary:`)
    console.log(`  Companies: ${Object.keys(companies).length}`)
    console.log(`  Products: ${products.length}`)

    await admin.app().delete()
  } catch (error) {
    console.error('Migration failed:', error)
    process.exit(1)
  }
}

migrateData()
