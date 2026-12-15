import type { ReactNode, ElementType } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: ElementType
  delay?: number
  y?: number
  duration?: number
}

export function Reveal({ children, className, as: Tag = 'div', delay, y, duration }: RevealProps) {
  const ref = useReveal<HTMLElement>({ delay, y, duration })
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
