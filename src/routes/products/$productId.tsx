import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import products from '../../data/products'
import { useCart } from '@/context/CartContext'
import { ProductCard } from '@/components/ProductCard'
import { useState } from 'react'
import { ShoppingCart, ChevronLeft, Check } from 'lucide-react'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [activeImage, setActiveImage] = useState(product.image)
  const [added, setAdded] = useState(false)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    })
    navigate({ to: '/checkout' })
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-black mb-8 transition-colors">
        <ChevronLeft size={16} /> Back to Shop
      </Link>

      <div className="flex flex-col md:flex-row gap-10 mb-16">
        {/* Images */}
        <div className="w-full md:w-[55%] space-y-3">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
            <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    activeImage === img ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="w-full md:w-[45%]">
          <div className="flex gap-2 mb-3">
            {product.isNew && (
              <span className="bg-black text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">New</span>
            )}
            {product.isBestseller && (
              <span className="border border-gray-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Best Seller</span>
            )}
          </div>

          <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">{product.brand}</p>
          <h1 className="text-3xl font-black leading-tight mb-2">{product.name}</h1>
          <p className="text-sm text-gray-500 capitalize mb-4">{product.gender} · {product.category}</p>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-black">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">-{discount}%</span>
              </>
            )}
          </div>

          {/* Color */}
          <div className="mb-5">
            <p className="text-sm font-semibold mb-2">
              Color: <span className="font-normal text-gray-600">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                    selectedColor === color
                      ? 'bg-black text-white border-black'
                      : 'border-gray-200 hover:border-black'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-6">
            <p className="text-sm font-semibold mb-2">
              Size: <span className="font-normal text-gray-600">{selectedSize}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-1.5 rounded-lg text-sm border font-medium transition-colors ${
                    selectedSize === size
                      ? 'bg-black text-white border-black'
                      : 'border-gray-200 hover:border-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-full font-bold text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-2 ${
                added
                  ? 'bg-green-500 text-white'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              {added ? (
                <>
                  <Check size={18} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={18} /> Add to Cart
                </>
              )}
            </button>
            <button
              onClick={handleBuyNow}
              className="w-full py-4 rounded-full font-bold text-sm uppercase tracking-wide border-2 border-black hover:bg-black hover:text-white transition-colors"
            >
              Buy Now
            </button>
          </div>

          {/* Description */}
          <div className="mt-8 pt-6 border-t">
            <h3 className="font-bold mb-3">Product Details</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Shipping note */}
          <div className="mt-4 p-4 bg-gray-50 rounded-xl text-sm text-gray-600">
            🚚 Free shipping on orders over $100 · Free returns within 30 days
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-black uppercase mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
