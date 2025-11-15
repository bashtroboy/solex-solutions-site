'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Stats {
  companies: number
  products: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ companies: 0, products: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [companiesRes, productsRes] = await Promise.all([
          fetch('/api/companies'),
          fetch('/api/products'),
        ])

        const companies = await companiesRes.json()
        const products = await productsRes.json()

        setStats({
          companies: companies.length,
          products: products.length,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Welcome to Admin</h1>

      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Companies Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Companies</h2>
            <p className="text-4xl font-bold text-blue-600 mb-4">{stats.companies}</p>
            <p className="text-gray-600 mb-4">Total partner companies in the system</p>
            <Link
              href="/admin/companies"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Manage Companies →
            </Link>
          </div>

          {/* Products Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Products & Services</h2>
            <p className="text-4xl font-bold text-green-600 mb-4">{stats.products}</p>
            <p className="text-gray-600 mb-4">Total products and services listed</p>
            <Link
              href="/admin/products"
              className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Manage Products →
            </Link>
          </div>
        </div>
      )}

      {/* Quick Links */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/admin/companies/new"
            className="block p-4 border border-gray-200 rounded hover:border-blue-500 hover:bg-blue-50 transition"
          >
            <p className="font-semibold text-gray-900">Add New Company</p>
            <p className="text-sm text-gray-600">Create a new partner company profile</p>
          </Link>

          <Link
            href="/admin/products/new"
            className="block p-4 border border-gray-200 rounded hover:border-green-500 hover:bg-green-50 transition"
          >
            <p className="font-semibold text-gray-900">Add New Product</p>
            <p className="text-sm text-gray-600">Create a new product or service listing</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
