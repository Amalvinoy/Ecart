import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { FaStar, FaShoppingCart, FaArrowLeft, FaHeart } from 'react-icons/fa'

function Viewproducts() {
  const { id } = useParams()
  const baseurl = `https://dummyjson.com/products/${id}`

  const [product, setProduct] = useState({})
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  const getProduct = async () => {
    try {
      setLoading(true)
      const response = await fetch(baseurl)
      const data = await response.json()
      setProduct(data)
    } catch (error) {
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getProduct()
  }, [id])

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400" />)
    }

    if (hasHalfStar) {
      stars.push(<FaStar key="half" className="text-yellow-400" />)
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} className="text-gray-300" />)
    }

    return stars
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!product.id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/products" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 transition duration-300">
          <FaArrowLeft className="mr-2" />
          Back to Products
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Product Image */}
            <div className="md:w-1/2">
              <div className="relative">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-96 object-cover"
                />
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition duration-300">
                  <FaHeart className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Product Details */}
            <div className="md:w-1/2 p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                <p className="text-gray-600 text-lg mb-4">{product.brand}</p>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex mr-2">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-gray-600">({product.rating})</span>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-3xl font-bold text-green-600">${product.price}</span>
                  {product.discountPercentage && (
                    <span className="ml-2 text-lg text-gray-500 line-through">
                      ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                    </span>
                  )}
                  {product.discountPercentage && (
                    <span className="ml-2 bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                      {product.discountPercentage}% OFF
                    </span>
                  )}
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-700 leading-relaxed">{product.description}</p>
                </div>

                {/* Stock Status */}
                <div className="mb-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    product.stock > 10
                      ? 'bg-green-100 text-green-800'
                      : product.stock > 0
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.stock > 10
                      ? 'In Stock'
                      : product.stock > 0
                      ? `Only ${product.stock} left`
                      : 'Out of Stock'
                    }
                  </span>
                </div>

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <div className="flex items-center">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded-l-md transition duration-300"
                    >
                      -
                    </button>
                    <span className="bg-gray-100 px-4 py-2 border-t border-b">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded-r-md transition duration-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center"
                    disabled={product.stock === 0}
                  >
                    <FaShoppingCart className="mr-2" />
                    Add to Cart
                  </button>
                  <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition duration-300">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="border-t px-8 py-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Category</h4>
                <p className="text-gray-600">{product.category}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Warranty</h4>
                <p className="text-gray-600">{product.warrantyInformation || '1 Year Warranty'}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Shipping</h4>
                <p className="text-gray-600">{product.shippingInformation || 'Free shipping on orders over $50'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Viewproducts


