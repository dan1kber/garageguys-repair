// app/api/lead/route.ts
// POST Route Handler — validates lead data, fires Telegram notification
// Server-only: API secrets never exposed to client bundle
import { leadSchema } from '@/lib/lead-schema'

export async function POST(request: Request) {
  // Parse request body
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Server-side validation (defense-in-depth — client also validates)
  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const { name, phone, serviceType, zip } = parsed.data

  // Pacific timestamp
  const timestamp = new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
  })

  // Telegram notification (D-11, D-12)
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    console.error('[telegram] Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID — notification skipped. Lead:', {
      name,
      phone,
      serviceType,
      timestamp,
    })
  } else {
    const telegramPromise = fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          parse_mode: 'HTML',
          text: `🔔 <b>New Lead</b>\n\n👤 <b>${name}</b>\n📞 <a href="tel:${phone}">${phone}</a>\n🔧 ${serviceType}\n📍 ZIP: ${zip}\n🕐 ${timestamp}`,
        }),
      }
    ).catch((err) => console.error('[telegram]', err))

    await Promise.allSettled([telegramPromise])
  }

  return Response.json({ ok: true })
}
