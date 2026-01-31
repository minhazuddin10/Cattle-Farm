import { useInView } from '../hooks/useInView'

export default function AnimatedSection({ children, className = '', as: Tag = 'div' }) {
  const [ref, isInView] = useInView()

  return (
    <Tag ref={ref} className={`animate-in ${isInView ? 'animate-in--visible' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  )
}
