'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm">
      <nav className="container py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          OT Solex
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <Link href="/products" className="text-gray-700 hover:text-blue-600 transition">
            Products
          </Link>
          <Link href="/companies" className="text-gray-700 hover:text-blue-600 transition">
            Companies
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">
            About
          </Link>
          <Link href="/admin" className="text-gray-700 hover:text-blue-600 transition">
            Admin
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-white shadow-lg md:hidden">
            <div className="flex flex-col p-4">
              <Link href="/products" className="py-2 text-gray-700 hover:text-blue-600">
                Products
              </Link>
              <Link href="/companies" className="py-2 text-gray-700 hover:text-blue-600">
                Companies
              </Link>
              <Link href="/about" className="py-2 text-gray-700 hover:text-blue-600">
                About
              </Link>
              <Link href="/admin" className="py-2 text-gray-700 hover:text-blue-600">
                Admin
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
