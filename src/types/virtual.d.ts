declare module 'virtual:portfolio-icons' {
  import type { LucideIcon } from 'lucide-react'

  export const brandIcons: Record<
    string,
    { path: string; hex: string; title: string }
  >
  export const lucideMap: Record<string, LucideIcon>
}
