'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Company } from '@/lib/firestore'

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await fetch('/api/companies')
        const data = await res.json()
        setCompanies(data)
      } catch (error) {
        console.error('Error fetching companies:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCompanies()
  }, [])

  if (loading) {
    return (
      <div className="container py-12">
        <p className="text-gray-600">Loading companies...</p>
      </div>
    )
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Partner Companies</h1>

      {companies.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No companies found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map(company => (
            <Link key={company.id} href={`/companies/${company.slug}`}>
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer p-6 h-full flex flex-col">
                {/* Logo or Placeholder */}
                <div className="w-full h-32 bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  {company.logo_url ? (
                    <img
                      src={company.logo_url}
                      alt={company.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="text-gray-400 text-center">
                      <p className="text-sm">{company.name}</p>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{company.name}</h3>

                <p className="text-gray-600 text-sm flex-1 mb-4 line-clamp-3">
                  {company.description}
                </p>

                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition self-start">
                  View Profile →
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
