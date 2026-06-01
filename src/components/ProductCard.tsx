import { Link } from '@tanstack/react-router'
import type { Product } from '@/data/products'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: product.sizes[0],
      color: product.colors[0],
      quantity: 1,
    })
  }

  return (
    <Link to="/products/$productId" params={{ productId: product.id.toString() }} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-gray-50 aspect-square mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.isNew && (
            <span className="bg-black text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
              New
            </span>
          )}
          {product.isBestseller && !product.isNew && (
            <span className="bg-white text-black text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-sm">
              Best Seller
            </span>
          )}
          {discount && (
            <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        {/* Quick add button */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 bg-white text-black p-2.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-black hover:text-white"
          title="Quick add to cart"
        >
          <ShoppingCart size={16} />
        </button>
      </div>

      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">{product.brand}</p>
        <h3 className="font-semibold text-sm text-gray-900 group-hover:text-black leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5 capitalize">{product.gender} · {product.category}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="font-bold text-sm">${product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>
        {/* Color swatches */}
        <div className="flex gap-1 mt-2">
          {product.colors.slice(0, 4).map((color) => (
            <span
              key={color}
              className="text-xs text-gray-500 border border-gray-200 rounded-full px-2 py-0.5"
            >
              {color}
            </span>
          ))}
          {product.colors.length > 4 && (
            <span className="text-xs text-gray-400">+{product.colors.length - 4}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
