import { Metadata } from 'next'
import PublicLayout from '@/components/layout/PublicLayout'
import Reveal from '@/components/ui/Reveal'
import connectDB from '@/lib/db'
import { SkillModel } from '@/lib/models'

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Technologies, tools, and frameworks I work with.',
}

async function getSkills() {
  try {
    await connectDB()
    const skills = await SkillModel.find().sort({ order: 1 }).lean()
    return JSON.parse(JSON.stringify(skills))
  } catch {
    return []
  }
}

export default async function SkillsPage() {
  const skills = await getSkills()

  const grouped = skills.reduce((acc: Record<string, any[]>, skill: any) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {})

  return (
    <PublicLayout>
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-16">
            <Reveal>
              <p className="section-label mb-4">Expertise</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl font-medium text-text-primary">Skills</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-text-secondary max-w-xl">
                Technologies and tools I use to build modern web applications.
              </p>
            </Reveal>
          </div>

          {Object.keys(grouped).length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-text-muted">No skills added yet.</p>
            </div>
          ) : (
            <div className="space-y-14">
              {Object.entries(grouped).map(([category, categorySkills]: [string, any[]], i) => (
                <Reveal key={category} delay={i * 0.1}>
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <h2 className="font-display text-2xl font-medium text-text-primary">{category}</h2>
                      <div className="flex-1 h-px bg-border" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categorySkills.map((skill) => (
                        <div key={skill._id} className="bg-surface-subtle border border-border rounded-xl p-4 hover:border-text-muted transition-all group">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-text-primary group-hover:text-text-secondary transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-xs text-text-muted">{skill.level}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-surface-elevated overflow-hidden">
                            <div
                              className="h-full bg-text-primary rounded-full transition-all duration-700"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  )
}
