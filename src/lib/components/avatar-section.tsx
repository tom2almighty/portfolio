'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

interface AvatarSectionProps {
  avatarUrl: string
  name: string
  tagline: string
  location?: string
}

export function AvatarSection({ avatarUrl, name, tagline, location }: AvatarSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-5"
    >
      {/* ── Avatar ──────────────────────────────────────── */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="relative shrink-0"
      >
        <div className="relative size-[72px] rounded-full overflow-hidden border-2 border-white/10 shadow-lg ring-2 ring-portfolio-accent/15">
          <img
            src={avatarUrl}
            alt={name}
            className="size-full object-cover"
            loading="eager"
          />
        </div>
      </motion.div>

      {/* ── Text ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="min-w-0 flex-1"
      >
        <h1 className="text-2xl font-bold tracking-tight text-portfolio-foreground">
          {name}
        </h1>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-portfolio-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-portfolio-accent">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-portfolio-accent opacity-50" />
              <span className="relative inline-flex size-1.5 rounded-full bg-portfolio-accent" />
            </span>
            {tagline}
          </span>
        </div>
        {location && (
          <p className="flex items-center gap-1 mt-1 text-[11px] text-portfolio-muted/70">
            <MapPin size={10} />
            {location}
          </p>
        )}
      </motion.div>
    </motion.div>
  )
}
