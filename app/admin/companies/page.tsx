'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Company } from '@/lib/firestore'

export default function AdminCompaniesPage() {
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

  const handleDelete = async (id: string | undefined) => {
    if (!id) return

    if (!window.confirm('Are you sure you want to delete this company?')) {
      return
    }

    try {
      const res = await fetch(`/api/companies/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setCompanies(companies.filter(c => c.id !== id))
      } else {
        alert('Failed to delete company')
      }
    } catch (error) {
      console.error('Error deleting company:', error)
      alert('Error deleting company')
    }
  }

  if (loading) {
    return <p className="text-gray-600">Loading...</p>
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
          <Link
            href="/admin/companies/new"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            + Add Company
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Contact
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {companies.map(company => (
              <tr key={company.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <p className="font-semibold text-gray-900">{company.name}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-600 line-clamp-2">{company.description}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-600">
                    {company.contact_email && (
                      <p>
                        <a href={`mailto:${company.contact_email}`} className="text-blue-600 hover:underline">
                          {company.contact_email}
                        </a>
                      </p>
                    )}
                    {company.contact_phone && <p>{company.contact_phone}</p>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/companies/${company.id}/edit`}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(company.id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {companies.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No companies found.</p>
          <Link
            href="/admin/companies/new"
            className="text-blue-600 hover:underline mt-2 inline-block"
          >
            Create your first company →
          </Link>
        </div>
      )}
    </div>
  )
}
