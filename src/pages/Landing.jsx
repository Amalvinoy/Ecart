import React from 'react'
import Cards from '../components/Cards'

function Landing() {
  // Dummy data for featured products
  const featuredProducts = [
    {
      id: 1,
      title: 'Smartphone',
      thumbnail: 'https://via.placeholder.com/300x200?text=Smartphone',
      description: 'Latest smartphone with advanced features'
    },
    {
      id: 2,
      title: 'Laptop',
      thumbnail: 'https://via.placeholder.com/300x200?text=Laptop',
      description: 'High-performance laptop for work and play'
    },
    {
      id: 3,
      title: 'Headphones',
      thumbnail: 'https://via.placeholder.com/300x200?text=Headphones',
      description: 'Noise-cancelling wireless headphones'
    },
    {
      id: 4,
      title: 'Smart Watch',
      thumbnail: 'https://via.placeholder.com/300x200?text=Smart+Watch',
      description: 'Fitness tracking smart watch'
    }
  ]

  const categories = [
    { name: 'Electronics', icon: '📱' },
    { name: 'Clothing', icon: '👕' },
    { name: 'Home & Garden', icon: '🏠' },
    { name: 'Sports', icon: '⚽' },
    { name: 'Books', icon: '📚' },
    { name: 'Beauty', icon: '💄' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to ECart</h1>
          <p className="text-xl mb-8">Discover amazing products at unbeatable prices</p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg text-lg transition duration-300">
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition duration-300 cursor-pointer">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="font-semibold">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Cards items={featuredProducts} />
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gray-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Thousands of Happy Customers</h2>
          <p className="text-xl mb-8">Sign up for our newsletter and get exclusive deals</p>
          <div className="flex justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-l-lg text-black w-64"
            />
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-r-lg transition duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
