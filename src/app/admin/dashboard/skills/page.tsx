import connectDB from '@/lib/db'
import { SkillModel } from '@/lib/models'
import SkillsManager from '@/components/admin/SkillsManager'

async function getSkills() {
  try {
    await connectDB()
    const skills = await SkillModel.find().sort({ order: 1 }).lean()
    return JSON.parse(JSON.stringify(skills))
  } catch {
    return []
  }
}

export default async function AdminSkills() {
  const skills = await getSkills()
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">Skills</h1>
        <p className="mt-1 text-sm text-text-muted">Manage your skills and proficiency levels.</p>
      </div>
      <SkillsManager initialSkills={skills} />
    </div>
  )
}
