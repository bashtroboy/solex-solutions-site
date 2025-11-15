'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login')
    }
  }, [status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <header className="bg-gray-900 text-white">
        <div className="container py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-300">{session.user?.email}</p>
            <form
              action={async () => {
                const { signOut } = await import('next-auth/react')
                await signOut({ redirect: true, callbackUrl: '/' })
              }}
            >
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <nav className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-4">
              <h2 className="font-bold text-gray-900 mb-4">Menu</h2>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/admin"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded transition"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/companies"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded transition"
                  >
                    Companies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/products"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded transition"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded transition"
                  >
                    Back to Site
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
