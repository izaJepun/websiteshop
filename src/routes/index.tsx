import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { ProductCard } from '@/components/ProductCard'
import { ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const newArrivals = products.filter((p) => p.isNew)
  const bestsellers = products.filter((p) => p.isBestseller)

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden bg-black">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&auto=format&fit=crop"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <p className="text-white/70 text-sm uppercase tracking-widest mb-3 font-medium">
            New Season 2025
          </p>
          <h1 className="text-white text-5xl md:text-7xl font-black uppercase tracking-tight mb-6 leading-none">
            Wear Your<br />Story
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-md">
            Premium clothing designed for those who move through the world on their own terms.
          </p>
          <div className="flex gap-4">
            <Link
              to="/shop"
              className="bg-white text-black px-8 py-3.5 font-bold rounded-full hover:bg-gray-100 transition-colors text-sm uppercase tracking-wide"
            >
              Shop Now
            </Link>
            <Link
              to="/shop"
              search={{ gender: 'women' } as any}
              className="border border-white text-white px-8 py-3.5 font-bold rounded-full hover:bg-white/10 transition-colors text-sm uppercase tracking-wide"
            >
              Women's
            </Link>
          </div>
        </div>
      </section>

      {/* Category tiles */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Sneakers', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop', category: 'sneakers' },
            { label: 'Tops', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop', category: 'tshirts' },
            { label: 'Outerwear', img: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop', category: 'jackets' },
            { label: 'Bottoms', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop', category: 'pants' },
          ].map((cat) => (
            <Link key={cat.label} to="/shop" search={{ category: cat.category } as any} className="group relative overflow-hidden rounded-2xl aspect-square bg-gray-100">
              <img src={cat.img} alt={cat.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-4 left-4">
                <span className="text-white font-bold text-lg uppercase tracking-wide">{cat.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Just dropped</p>
              <h2 className="text-3xl font-black uppercase">New Arrivals</h2>
            </div>
            <Link to="/shop" search={{ isNew: 'true' } as any} className="flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Banner */}
      <section className="bg-black text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Limited time</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase leading-none mb-4">
              Up to 30% Off<br />
              <span className="text-gray-400">Selected Styles</span>
            </h2>
            <p className="text-gray-400 mb-6">Shop our curated sale selection — quality pieces at exceptional prices.</p>
            <Link
              to="/shop"
              search={{ sale: 'true' } as any}
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-gray-100 transition-colors"
            >
              Shop Sale <ArrowRight size={16} />
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop"
            alt="Sale"
            className="w-72 h-72 object-cover rounded-2xl hidden md:block"
          />
        </div>
      </section>

      {/* Bestsellers */}
      {bestsellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Customer favorites</p>
              <h2 className="text-3xl font-black uppercase">Bestsellers</h2>
            </div>
            <Link to="/shop" className="flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Order via Telegram CTA */}
      <section className="bg-blue-50 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg viewBox="0 0 24 24" className="w-9 h-9 fill-white">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black uppercase mb-3">Order via Telegram</h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Prefer a personal touch? Place your order directly through Telegram for quick, easy assistance from our team.
          </p>
          <Link
            to="/checkout"
            search={{ via: 'telegram' } as any}
            className="inline-flex items-center gap-2 bg-blue-500 text-white px-8 py-3.5 rounded-full font-bold hover:bg-blue-600 transition-colors"
          >
            Order on Telegram
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <p className="text-2xl font-black uppercase tracking-tight mb-3">
                ALHENA<span className="text-gray-500">SHOP</span>
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">
                Premium clothing for the modern individual. Quality craftsmanship, timeless design.
              </p>
            </div>
            {[
              { title: 'Shop', links: ['Men', 'Women', 'Sneakers', 'Sale'] },
              { title: 'Help', links: ['Sizing Guide', 'Shipping & Returns', 'Contact Us', 'FAQ'] },
              { title: 'Company', links: ['About', 'Careers', 'Press', 'Sustainability'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs font-bold uppercase tracking-widest mb-3 text-gray-400">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <span className="text-sm text-gray-500 hover:text-white cursor-pointer transition-colors">{link}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">© 2025 ThreadCo. All rights reserved.</p>
            <p className="text-xs text-gray-500">Free shipping on orders over $100</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
