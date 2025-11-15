'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Product } from '@/lib/firestore'

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [companies, setCompanies] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCompany, setSelectedCompany] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, companiesRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/companies'),
        ])

        const productsData = await productsRes.json()
        const companiesData = await companiesRes.json()

        setProducts(productsData)

        // Create company name to ID map
        const companyMap: Record<string, string> = {}
        companiesData.forEach((c: any) => {
          companyMap[c.name] = c.id
        })
        setCompanies(companyMap)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCompany = !selectedCompany || product.company_name === selectedCompany

    return matchesSearch && matchesCompany
  })

  const uniqueCompanies = Array.from(new Set(products.map(p => p.company_name))).sort()

  if (loading) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Products & Services</h1>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={selectedCompany}
          onChange={e => setSelectedCompany(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Companies</option>
          {uniqueCompanies.map(company => (
            <option key={company} value={company}>
              {company}
            </option>
          ))}
        </select>
      </div>

      {/* Results Count */}
      <p className="text-gray-600 mb-6">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <Link key={product.id} href={`/products/${product.slug}`}>
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer p-6 h-full flex flex-col">
                {product.featured_image && (
                  <img
                    src={product.featured_image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded mb-4"
                  />
                )}

                <div className="flex-1">
                  <div className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold mb-2">
                    {product.company_name}
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>

                  <p className="text-gray-600 text-sm mb-4">{product.tagline}</p>

                  <div className="text-sm text-gray-700 mb-4">
                    <p className="font-semibold mb-1">Pricing:</p>
                    <p>{product.pricing_model}</p>
                  </div>
                </div>

                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition self-start mt-4">
                  Learn More →
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
