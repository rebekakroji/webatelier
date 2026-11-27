import { ArrowUpRight } from 'lucide-react'

/**
 * Arrow that slides out diagonally and a fresh one slides in on parent `.group` hover.
 */
export default function ArrowSwap({ className = 'size-4', strokeWidth = 1.25 }) {
  return (
    <span className={`relative inline-block shrink-0 overflow-hidden ${className}`} aria-hidden="true">
      <ArrowUpRight
        className="absolute inset-0 size-full transition-transform duration-500 ease-editorial group-hover:translate-x-full group-hover:-translate-y-full"
        strokeWidth={strokeWidth}
      />
      <ArrowUpRight
        className="absolute inset-0 size-full -translate-x-full translate-y-full transition-transform duration-500 ease-editorial group-hover:translate-x-0 group-hover:translate-y-0"
        strokeWidth={strokeWidth}
      />
    </span>
  )
}
