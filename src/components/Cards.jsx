import React from 'react'
import { Link } from 'react-router-dom'
import { FaStar } from 'react-icons/fa'

function Cards({ items }) {
  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400 text-sm" />)
    }

    const emptyStars = 5 - fullStars
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaStar key={`empty-${i}`} className="text-gray-300 text-sm" />)
    }

    return stars
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
      {items.map(item => (
        <Link
          key={item.id}
          to={`/Viewproducts/${item.id}`}
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden group"
        >
          <div className="relative">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
            />
            {item.discountPercentage && (
              <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                -{item.discountPercentage}%
              </div>
            )}
          </div>

          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition duration-300">
              {item.title}
            </h3>

            <div className="flex items-center mb-2">
              <div className="flex mr-2">
                {renderStars(item.rating)}
              </div>
              <span className="text-gray-600 text-sm">({item.rating})</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-green-600">${item.price}</span>
                {item.discountPercentage && (
                  <span className="text-sm text-gray-500 line-through">
                    ${(item.price / (1 - item.discountPercentage / 100)).toFixed(2)}
                  </span>
                )}
              </div>

              <span className={`px-2 py-1 rounded text-xs font-medium ${
                item.stock > 10
                  ? 'bg-green-100 text-green-800'
                  : item.stock > 0
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <p className="text-gray-600 text-sm mt-2 line-clamp-2">
              {item.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Cards
