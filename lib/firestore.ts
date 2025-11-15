import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Query,
} from 'firebase/firestore'
import { db } from './firebase'

// Types
export interface Company {
  id?: string
  slug: string
  name: string
  description: string
  logo_url?: string
  website_url?: string
  linkedin?: string
  twitter?: string
  youtube?: string
  contact_email?: string
  contact_phone?: string
  founded_year?: number
  headquarters?: string
  created_at?: Date
  updated_at?: Date
}

export interface Product {
  id?: string
  slug: string
  company_id: string
  company_name: string
  name: string
  tagline: string
  description: string
  value_propositions: string[]
  supported_products: string[]
  pricing_model: string
  customers: string[]
  contact_person?: string
  contact_email?: string
  contact_phone?: string
  images: string[]
  video_url?: string
  featured_image?: string
  categories: string[]
  status: 'draft' | 'published'
  created_at?: Date
  updated_at?: Date
}

// Company Operations
export async function getCompanies(): Promise<Company[]> {
  const q = query(collection(db, 'companies'), orderBy('name'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Company))
}

export async function getCompanyBySlug(slug: string): Promise<Company | null> {
  const q = query(collection(db, 'companies'), where('slug', '==', slug))
  const snapshot = await getDocs(q)
  if (snapshot.empty) return null
  const doc = snapshot.docs[0]
  return { id: doc.id, ...doc.data() } as Company
}

export async function getCompanyById(id: string): Promise<Company | null> {
  const docRef = doc(db, 'companies', id)
  const docSnap = await getDoc(docRef)
  if (!docSnap.exists()) return null
  return { id: docSnap.id, ...docSnap.data() } as Company
}

export async function createCompany(company: Company): Promise<string> {
  const docRef = await addDoc(collection(db, 'companies'), {
    ...company,
    created_at: new Date(),
    updated_at: new Date(),
  })
  return docRef.id
}

export async function updateCompany(id: string, company: Partial<Company>): Promise<void> {
  const docRef = doc(db, 'companies', id)
  await updateDoc(docRef, {
    ...company,
    updated_at: new Date(),
  })
}

export async function deleteCompany(id: string): Promise<void> {
  const docRef = doc(db, 'companies', id)
  await deleteDoc(docRef)
}

// Product Operations
export async function getProducts(): Promise<Product[]> {
  const q = query(collection(db, 'products'), orderBy('name'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product))
}

export async function getPublishedProducts(): Promise<Product[]> {
  const q = query(
    collection(db, 'products'),
    where('status', '==', 'published'),
    orderBy('name')
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product))
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const q = query(collection(db, 'products'), where('slug', '==', slug))
  const snapshot = await getDocs(q)
  if (snapshot.empty) return null
  const doc = snapshot.docs[0]
  return { id: doc.id, ...doc.data() } as Product
}

export async function getProductsByCompanyId(companyId: string): Promise<Product[]> {
  const q = query(
    collection(db, 'products'),
    where('company_id', '==', companyId),
    where('status', '==', 'published'),
    orderBy('name')
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product))
}

export async function getProductById(id: string): Promise<Product | null> {
  const docRef = doc(db, 'products', id)
  const docSnap = await getDoc(docRef)
  if (!docSnap.exists()) return null
  return { id: docSnap.id, ...docSnap.data() } as Product
}

export async function createProduct(product: Product): Promise<string> {
  const docRef = await addDoc(collection(db, 'products'), {
    ...product,
    created_at: new Date(),
    updated_at: new Date(),
  })
  return docRef.id
}

export async function updateProduct(id: string, product: Partial<Product>): Promise<void> {
  const docRef = doc(db, 'products', id)
  await updateDoc(docRef, {
    ...product,
    updated_at: new Date(),
  })
}

export async function deleteProduct(id: string): Promise<void> {
  const docRef = doc(db, 'products', id)
  await deleteDoc(docRef)
}
