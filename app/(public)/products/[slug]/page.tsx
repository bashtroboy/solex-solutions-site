'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Product, Company } from '@/lib/firestore'
import { getProductBySlug, getCompanyById } from '@/lib/firestore'

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [company, setCompany] = useState<Company | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prod = await getProductBySlug(params.slug)
        if (!prod) {
          setLoading(false)
          return
        }

        setProduct(prod)

        if (prod.company_id) {
          const comp = await getCompanyById(prod.company_id)
          setCompany(comp)
        }
      } catch (error) {
        console.error('Error fetching product:', error)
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

  if (!product) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/products" className="text-blue-600 hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link href="/products" className="text-blue-600 hover:underline">
          ← Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="mb-8">
            <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">
              {product.company_name}
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

            <p className="text-xl text-gray-600 mb-6">{product.tagline}</p>

            {product.featured_image && (
              <img
                src={product.featured_image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg mb-8"
              />
            )}
          </div>

          {/* Value Propositions */}
          {product.value_propositions.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Benefits</h2>
              <ul className="space-y-3">
                {product.value_propositions.map((prop, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span className="text-gray-700">{prop}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{product.description}</p>
          </div>

          {/* Images Gallery */}
          {product.images.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.images.map((image, idx) => (
                  <img
                    key={idx}
                    src={image}
                    alt={`Screenshot ${idx + 1}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Video */}
          {product.video_url && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Video</h2>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src={product.video_url}
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          )}

          {/* Technical Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.supported_products.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Supported Products</h3>
                <ul className="space-y-2">
                  {product.supported_products.map((supported, idx) => (
                    <li key={idx} className="text-gray-700">
                      • {supported}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.customers.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Customers</h3>
                <ul className="space-y-2">
                  {product.customers.map((customer, idx) => (
                    <li key={idx} className="text-gray-700">
                      • {customer}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {product.pricing_model && (
            <div className="mt-8 bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Pricing Model</h3>
              <p className="text-gray-700">{product.pricing_model}</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Contact Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Get in Touch</h3>

            {product.contact_person && (
              <div className="mb-4">
                <p className="text-sm text-gray-600">Contact Person</p>
                <p className="font-semibold text-gray-900">{product.contact_person}</p>
              </div>
            )}

            {product.contact_email && (
              <div className="mb-4">
                <a
                  href={`mailto:${product.contact_email}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700"
                >
                  <span className="text-sm">✉</span>
                  <span className="ml-2">{product.contact_email}</span>
                </a>
              </div>
            )}

            {product.contact_phone && (
              <div className="mb-6">
                <a
                  href={`tel:${product.contact_phone}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700"
                >
                  <span className="text-sm">☎</span>
                  <span className="ml-2">{product.contact_phone}</span>
                </a>
              </div>
            )}

            {company && (
              <Link
                href={`/companies/${company.slug}`}
                className="inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                View Company →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
