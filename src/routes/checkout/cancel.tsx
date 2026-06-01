import { Link, createFileRoute } from '@tanstack/react-router'
import { XCircle } from 'lucide-react'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <XCircle size={80} className="text-gray-300" strokeWidth={1.5} />
        </div>
        <h1 className="text-3xl font-black uppercase mb-3">Order Cancelled</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Your order was not placed. No charges were made.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/checkout"
            className="bg-black text-white px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-gray-800 transition-colors"
          >
            Try Again
          </Link>
          <Link
            to="/shop"
            className="border-2 border-black px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-black hover:text-white transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    </div>
  )
}
