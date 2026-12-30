'use client'

import type { ExperienceContentProps, ExperienceBlockProps } from '@/types'
import { InlineMarkdown } from '@/components/InlineMarkdown'
import { loadItemVariants, loadListVariants } from '@/lib/motion'
import { motion } from 'framer-motion'

function WorkEntry({ e }: { e: ExperienceBlockProps }) {
  return (
    <motion.div variants={loadItemVariants} className="flex w-full items-start gap-1 py-1.5 text-left">
      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-body" />
      </span>
      <p className="min-w-0 flex-1 font-sans text-[11px] leading-[1.65] text-body sm:text-xs">
        <InlineMarkdown text={e.text ?? ''} />
      </p>
    </motion.div>
  )
}

export function ExperienceContent({ current, prev }: ExperienceContentProps) {
  const renderList = (items: ExperienceBlockProps[], section: string) =>
    items.map((e, i) => <WorkEntry key={`${section}-${i}`} e={e} />)

  return (
    <motion.div variants={loadListVariants} className="mt-1 lowercase">
      <motion.h3 variants={loadItemVariants} className="mb-2 font-sans text-xs font-light text-foreground sm:text-sm">current</motion.h3>
      {renderList(current, 'current')}

      <motion.h3 variants={loadItemVariants} className="mb-2 mt-5 font-sans text-xs font-light text-foreground sm:text-sm">prev</motion.h3>
      {renderList(prev, 'prev')}
    </motion.div>
  )
}
