import connectDB from '@/lib/db'
import { ContactModel } from '@/lib/models'
import MessagesClient from '@/components/admin/MessagesClient'

async function getMessages() {
  try {
    await connectDB()
    const messages = await ContactModel.find().sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(messages))
  } catch {
    return []
  }
}

export default async function AdminMessages() {
  const messages = await getMessages()
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">Messages</h1>
        <p className="mt-1 text-sm text-text-muted">
          {messages.filter((m: any) => !m.read).length} unread · {messages.length} total
        </p>
      </div>
      <MessagesClient initialMessages={messages} />
    </div>
  )
}
