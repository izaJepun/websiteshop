import { createFileRoute, Link } from '@tanstack/react-router'
import { CheckCircle } from 'lucide-react'

export const Route = createFileRoute('/checkout/success')({
  validateSearch: (search: Record<string, string>) => ({
    orderId: search.orderId ? Number(search.orderId) : undefined,
  }),
  component: SuccessPage,
})

function SuccessPage() {
  const { orderId } = Route.useSearch()

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <CheckCircle size={80} className="text-green-500" strokeWidth={1.5} />
        </div>
        <h1 className="text-3xl font-black uppercase mb-3">Order Placed!</h1>
        {orderId && (
          <p className="text-gray-500 text-sm mb-2">Order #{orderId}</p>
        )}
        <p className="text-gray-600 mb-8 leading-relaxed">
          Thank you for your order! We've received it and will process it shortly. You'll receive a confirmation via email and our team will be in touch.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="bg-black text-white px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/shop"
            className="border-2 border-black px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-black hover:text-white transition-colors"
          >
            Keep Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
