'use client'

import dynamic from 'next/dynamic'
import { AnimatePresence } from 'framer-motion'
import { ProjectCard } from '@/components/ProjectCard'
import type { ProjectItemProps, ProjectsContentProps } from '@/types'
import { useState } from 'react'

const GitHubActivity = dynamic(
  () => import('@/components/GitHubActivity').then((module) => module.GitHubActivity),
)

const ProjectDetailsModal = dynamic(
  () => import('@/components/ProjectDetailsModal').then((module) => module.ProjectDetailsModal),
)

interface SelectedProject {
  project: ProjectItemProps
  images: string[]
}

function revealDelay(order: number) {
  return 0.12 + order * 0.16
}

export function ProjectsContent({ current, prev }: ProjectsContentProps) {
  const [selected, setSelected] = useState<SelectedProject | null>(null)
  const projects = [...current, ...prev]

  return (
    <>
      {/* Three-up grid built with flex so a row that isn't full stays centered. */}
      <div className="mx-auto mt-3 flex w-full max-w-[620px] flex-wrap justify-center gap-2 lowercase">
        {projects.map((project, index) => (
          <div key={`${project.name}-${index}`} className="w-full sm:w-[calc((100%-1rem)/3)]">
            <ProjectCard
              {...project}
              revealDelay={revealDelay(index)}
              onOpen={(images) => setSelected({ project, images })}
            />
          </div>
        ))}

        <div className="mt-6 w-full">
          <GitHubActivity revealDelay={revealDelay(projects.length)} />
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <ProjectDetailsModal
            project={selected.project}
            images={selected.images}
            onClose={() => setSelected(null)}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}
