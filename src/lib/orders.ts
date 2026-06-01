import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const OrderItemSchema = z.object({
  productId: z.number(),
  name: z.string(),
  image: z.string(),
  price: z.number(),
  size: z.string(),
  color: z.string(),
  quantity: z.number(),
})

const PlaceOrderSchema = z.object({
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(1),
  customerAddress: z.string().min(1),
  items: z.array(OrderItemSchema),
  totalAmount: z.number(),
  source: z.enum(['website', 'telegram']),
})

export type PlaceOrderInput = z.infer<typeof PlaceOrderSchema>

export const placeOrder = createServerFn({ method: 'POST' })
  .inputValidator((data: PlaceOrderInput) => PlaceOrderSchema.parse(data))
  .handler(async ({ data }) => {
    const { db } = await import('../../db/index.js')
    const { orders } = await import('../../db/schema.js')

    const [order] = await db
      .insert(orders)
      .values({
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        customerAddress: data.customerAddress,
        items: data.items,
        totalAmount: data.totalAmount,
        status: 'pending',
        source: data.source,
      })
      .returning()

    // Send Telegram notification if configured
    const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN
    const telegramChatId = process.env.TELEGRAM_CHAT_ID

    if (telegramBotToken && telegramChatId) {
      const itemList = data.items
        .map((i) => `• ${i.name} (${i.size}, ${i.color}) x${i.quantity} — $${(i.price * i.quantity).toFixed(2)}`)
        .join('\n')

      const message = `🛍️ *New Order #${order.id}*\n\n` +
        `*Customer:* ${data.customerName}\n` +
        `*Email:* ${data.customerEmail}\n` +
        `*Phone:* ${data.customerPhone}\n` +
        `*Address:* ${data.customerAddress}\n\n` +
        `*Items:*\n${itemList}\n\n` +
        `*Total: $${(data.totalAmount / 100).toFixed(2)}*\n` +
        `*Source:* ${data.source}`

      try {
        await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text: message,
            parse_mode: 'Markdown',
          }),
        })
      } catch {
        // Telegram notification failure doesn't fail the order
      }
    }

    return { orderId: order.id, success: true }
  })
