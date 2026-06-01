import { Link, useNavigate } from '@tanstack/react-router'
import { ShoppingCart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { CartDrawer } from './CartDrawer'

interface NavCategory {
  label: string
  to: string
  search?: Record<string, string>
}

const categories: NavCategory[] = [
  { label: 'Men', to: '/shop', search: { gender: 'men' } },
  { label: 'Women', to: '/shop', search: { gender: 'women' } },
  { label: 'Sneakers', to: '/shop', search: { category: 'sneakers' } },
  { label: 'Tops', to: '/shop', search: { category: 'tshirts' } },
  { label: 'Outerwear', to: '/shop', search: { category: 'jackets' } },
  { label: 'Bottoms', to: '/shop', search: { category: 'pants' } },
  { label: 'Sale', to: '/shop', search: { sale: 'true' } },
]

export function Navbar() {
  const { totalItems } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate({ to: '/shop', search: { q: searchQuery.trim() } as any })
      setSearchQuery('')
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          {/* Top bar */}
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 -ml-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link to="/" className="text-2xl font-black tracking-tight text-black uppercase">
              Thread<span className="text-gray-400">Co</span>
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.label}
                  to={cat.to as any}
                  search={cat.search as any}
                  className="text-sm font-medium text-gray-700 hover:text-black transition-colors uppercase tracking-wide"
                >
                  {cat.label}
                </Link>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-3">
              <form onSubmit={handleSearch} className="hidden md:flex items-center border border-gray-200 rounded-full px-3 py-1.5 gap-2 focus-within:border-black transition-colors">
                <Search size={14} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-sm outline-none w-36 bg-transparent"
                />
              </form>
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden border-t border-gray-100 py-4 space-y-1">
              {categories.map((cat) => (
                <Link
                  key={cat.label}
                  to={cat.to as any}
                  search={cat.search as any}
                  className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-black uppercase tracking-wide"
                  onClick={() => setMenuOpen(false)}
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
