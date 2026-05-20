import connectDB from '@/lib/db'
import { ServiceModel } from '@/lib/models'
import ServicesManager from '@/components/admin/ServicesManager'

async function getServices() {
  try {
    await connectDB()
    const services = await ServiceModel.find().sort({ order: 1 }).lean()
    return JSON.parse(JSON.stringify(services))
  } catch {
    return []
  }
}

export default async function AdminServices() {
  const services = await getServices()
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">Services</h1>
        <p className="mt-1 text-sm text-text-muted">Manage the services you offer.</p>
      </div>
      <ServicesManager initialServices={services} />
    </div>
  )
}
