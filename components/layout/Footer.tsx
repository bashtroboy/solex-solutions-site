export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">OT Solex</h3>
            <p className="text-gray-400">
              Showcasing innovative partner solutions for OpenText products
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="text-gray-400 space-y-2">
              <li><a href="/products" className="hover:text-white transition">Products</a></li>
              <li><a href="/companies" className="hover:text-white transition">Companies</a></li>
              <li><a href="/about" className="hover:text-white transition">About</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <p className="text-gray-400">
              <a href="mailto:info@otsolex.com" className="hover:text-white transition">
                info@otsolex.com
              </a>
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} OT Solex. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
