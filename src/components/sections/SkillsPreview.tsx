import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'
import connectDB from '@/lib/db'
import { SkillModel } from '@/lib/models'

async function getSkills() {
  try {
    await connectDB()
    const skills = await SkillModel.find().sort({ order: 1 }).limit(12).lean()
    return JSON.parse(JSON.stringify(skills))
  } catch {
    return []
  }
}

export default async function SkillsPreview() {
  const skills = await getSkills()

  // Group by category
  const grouped = skills.reduce((acc: Record<string, any[]>, skill: any) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {})

  return (
    <section className="section-padding border-t border-border">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-14">
          <div>
            <Reveal>
              <p className="section-label mb-4">Expertise</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-text-primary">
                Skills &amp; Tools
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link href="/skills" className="hidden sm:flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors group">
              All Skills
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {Object.keys(grouped).length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-text-muted text-sm">No skills added yet.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {Object.entries(grouped).map(([category, categorySkills]: [string, any[]], i) => (
              <Reveal key={category} delay={i * 0.1}>
                <div>
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">{category}</p>
                  <div className="flex flex-wrap gap-3">
                    {categorySkills.map((skill) => (
                      <div key={skill._id} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-subtle border border-border hover:border-text-muted transition-colors group">
                        <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                          {skill.name}
                        </span>
                        {/* Level indicator */}
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, j) => (
                            <div
                              key={j}
                              className={`w-1 h-1 rounded-full ${
                                j < Math.round(skill.level / 20)
                                  ? 'bg-text-primary'
                                  : 'bg-border'
                              }`}
                            />
                          ))}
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
  )
}
