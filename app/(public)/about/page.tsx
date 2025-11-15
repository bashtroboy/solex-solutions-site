export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About OT Solex</h1>

        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="mb-6">
            OT Solex is a community of innovative partners building solutions and services for OpenText products. Our platform showcases the best of what our partner network has to offer.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Mission</h2>
          <p className="mb-6">
            To empower OpenText customers by providing them with a comprehensive catalog of partner-built solutions that extend, enhance, and integrate with OpenText products.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Offer</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Browse hundreds of partner solutions and services</li>
            <li>Connect directly with specialized OpenText partners</li>
            <li>Discover innovative products for your business needs</li>
            <li>Access detailed product information and pricing</li>
            <li>Get in touch with partner companies for demos and support</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Partner Community</h2>
          <p className="mb-6">
            Our partner network consists of specialized firms providing implementation services, custom development, consulting, and ready-made solutions for the OpenText ecosystem. Whether you're looking for strategic consulting, rapid implementation, or innovative add-ons, you'll find the right partner here.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Get in Touch</h2>
          <p className="mb-6">
            Have questions about a particular product or company? Reach out to us at{' '}
            <a href="mailto:info@otsolex.com" className="text-blue-600 hover:underline">
              info@otsolex.com
            </a>
            {' '}or use the contact information provided on each partner's profile.
          </p>
        </div>
      </div>
    </div>
  )
}
