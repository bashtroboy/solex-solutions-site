'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Company, Product, getCompanyBySlug, getProductsByCompanyId } from '@/lib/firestore'

export default function CompanyDetailPage({ params }: { params: { slug: string } }) {
  const [company, setCompany] = useState<Company | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const comp = await getCompanyBySlug(params.slug)
        if (!comp) {
          setLoading(false)
          return
        }

        setCompany(comp)

        if (comp.id) {
          const prods = await getProductsByCompanyId(comp.id)
          setProducts(prods)
        }
      } catch (error) {
        console.error('Error fetching company:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [params.slug])

  if (loading) {
    return (
      <div className="container py-12">
        <p className="text-gray-600">Loading...</p>
      </div>
    )
  }

  if (!company) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Company Not Found</h1>
          <Link href="/companies" className="text-blue-600 hover:underline">
            Back to Companies
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link href="/companies" className="text-blue-600 hover:underline">
          ← Companies
        </Link>
      </div>

      {/* Header Section */}
      <div className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo */}
          <div className="md:col-span-1">
            {company.logo_url ? (
              <img
                src={company.logo_url}
                alt={company.name}
                className="w-full h-64 object-contain bg-gray-100 rounded-lg p-4"
              />
            ) : (
              <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-gray-400 text-lg font-semibold">{company.name}</p>
                </div>
              </div>
            )}
          </div>

          {/* Company Info */}
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{company.name}</h1>

            <p className="text-lg text-gray-600 mb-6">{company.description}</p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{products.length}</p>
                <p className="text-gray-600">Products & Services</p>
              </div>
              {company.founded_year && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{new Date().getFullYear() - company.founded_year}</p>
                  <p className="text-gray-600">Years Experience</p>
                </div>
              )}
            </div>

            {/* Contact & Links */}
            <div className="flex flex-wrap gap-3">
              {company.website_url && (
                <a
                  href={company.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                >
                  🌐 Website
                </a>
              )}

              {company.linkedin && (
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
                >
                  in LinkedIn
                </a>
              )}

              {company.twitter && (
                <a
                  href={company.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-sky-100 text-sky-700 rounded-lg hover:bg-sky-200 transition"
                >
                  𝕏 Twitter
                </a>
              )}

              {company.youtube && (
                <a
                  href={company.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                >
                  ▶ YouTube
                </a>
              )}

              {company.contact_email && (
                <a
                  href={`mailto:${company.contact_email}`}
                  className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition"
                >
                  ✉ Email
                </a>
              )}

              {company.contact_phone && (
                <a
                  href={`tel:${company.contact_phone}`}
                  className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition"
                >
                  ☎ Call
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      {products.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Products & Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <Link key={product.id} href={`/products/${product.slug}`}>
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer p-6 h-full flex flex-col">
                  {product.featured_image && (
                    <img
                      src={product.featured_image}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded mb-4"
                    />
                  )}

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>

                  <p className="text-gray-600 text-sm flex-1 mb-4">{product.tagline}</p>

                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition self-start">
                    Learn More →
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {products.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No products found for this company yet.</p>
        </div>
      )}
    </div>
  )
}
