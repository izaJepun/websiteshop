import { createFileRoute } from '@tanstack/react-router'
import products, { type Product } from '@/data/products'
import { ProductCard } from '@/components/ProductCard'
import { useState, useMemo } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'

export const Route = createFileRoute('/shop')({
  validateSearch: (search: Record<string, string>) => ({
    category: search.category as Product['category'] | undefined,
    gender: search.gender as Product['gender'] | undefined,
    sale: search.sale,
    isNew: search.isNew,
    q: search.q,
  }),
  component: ShopPage,
})

const CATEGORIES: { value: Product['category']; label: string }[] = [
  { value: 'sneakers', label: 'Sneakers' },
  { value: 'tshirts', label: 'Tops' },
  { value: 'hoodies', label: 'Hoodies' },
  { value: 'jackets', label: 'Outerwear' },
  { value: 'pants', label: 'Bottoms' },
  { value: 'shorts', label: 'Shorts' },
  { value: 'accessories', label: 'Accessories' },
]

const GENDERS: { value: Product['gender']; label: string }[] = [
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'unisex', label: 'Unisex' },
  { value: 'kids', label: 'Kids' },
]

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest'

function ShopPage() {
  const search = Route.useSearch()
  const [activeCategory, setActiveCategory] = useState<Product['category'] | 'all'>(search.category ?? 'all')
  const [activeGender, setActiveGender] = useState<Product['gender'] | 'all'>(search.gender ?? 'all')
  const [sort, setSort] = useState<SortOption>('featured')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = products

    if (search.q) {
      const q = search.q.toLowerCase()
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.includes(q)
      )
    }

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory)
    }
    if (activeGender !== 'all') {
      result = result.filter((p) => p.gender === activeGender || p.gender === 'unisex')
    }
    if (search.sale === 'true') {
      result = result.filter((p) => !!p.originalPrice)
    }
    if (search.isNew === 'true') {
      result = result.filter((p) => p.isNew)
    }

    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'newest') result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))

    return result
  }, [activeCategory, activeGender, sort, search.q, search.sale, search.isNew])

  const clearFilters = () => {
    setActiveCategory('all')
    setActiveGender('all')
  }

  const hasFilters = activeCategory !== 'all' || activeGender !== 'all'

  const pageTitle = search.q
    ? `Search: "${search.q}"`
    : search.sale === 'true'
    ? 'Sale'
    : search.isNew === 'true'
    ? 'New Arrivals'
    : 'All Products'

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Page header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black uppercase">{pageTitle}</h1>
          <p className="text-sm text-gray-400 mt-1">{filtered.length} items</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm font-medium border border-gray-200 px-4 py-2 rounded-full hover:border-black transition-colors"
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="text-sm border border-gray-200 rounded-full px-4 py-2 outline-none hover:border-black transition-colors cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="mb-8 p-6 border border-gray-100 rounded-2xl bg-gray-50">
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                    activeCategory === 'all' ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'
                  }`}
                >
                  All
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setActiveCategory(c.value)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                      activeCategory === c.value ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Gender</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveGender('all')}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                    activeGender === 'all' ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'
                  }`}
                >
                  All
                </button>
                {GENDERS.map((g) => (
                  <button
                    key={g.value}
                    onClick={() => setActiveGender(g.value)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                      activeGender === g.value ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="mt-4 flex items-center gap-1.5 text-sm text-gray-500 hover:text-black">
              <X size={14} /> Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Products grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-xl font-semibold mb-2">No products found</p>
          <p className="text-sm">Try adjusting your filters or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
