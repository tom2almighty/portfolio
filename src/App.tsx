'use client'

import { AvatarSection } from '@/lib/components/avatar-section'
import { LinkGrid } from '@/lib/components/link-card'
import { SocialLinks } from '@/lib/components/social-links'
import profile from '@/config/profile'

export default function App() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-8 overflow-hidden">
      {/* ── Background layers ────────────────────────────── */}

      {/* Grid pattern */}
      <div className="fixed inset-0 bg-grid pointer-events-none opacity-[0.15] dark:opacity-[0.07]" />

      {/* Soft gradient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 size-80 rounded-full bg-gradient-to-br from-portfolio-accent/8 via-purple-500/5 to-transparent blur-3xl" />
        <div className="absolute -bottom-24 -left-24 size-80 rounded-full bg-gradient-to-tr from-pink-500/5 via-portfolio-accent/8 to-transparent blur-3xl" />
      </div>

      {/* Floating dots */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[15%] left-[10%] size-1.5 rounded-full bg-portfolio-accent/20" />
        <div className="absolute top-[30%] right-[15%] size-1 rounded-full bg-purple-400/20" />
        <div className="absolute bottom-[25%] left-[20%] size-1.5 rounded-full bg-portfolio-accent/15" />
        <div className="absolute bottom-[35%] right-[10%] size-1 rounded-full bg-pink-400/15" />
      </div>

      {/* ── Card stack ────────────────────────────────────── */}
      <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl mx-auto">

        {/* Outer card (frame) */}
        <div className="rounded-2xl border border-portfolio-border/15 bg-portfolio-card/40 p-1.5 shadow-lg shadow-black/5">
          {/* Inner card (content) */}
          <div className="rounded-xl border border-portfolio-border/30 bg-portfolio-card p-5 sm:p-6 lg:p-8 shadow-sm space-y-5 sm:space-y-6">
            {/* Avatar + Name (side-by-side) */}
            <AvatarSection
              avatarUrl={profile.avatarUrl}
              name={profile.name}
              tagline={profile.tagline}
              location={profile.location}
            />

            {/* Bio */}
            {profile.bio && (
              <p className="text-xs text-portfolio-muted leading-relaxed -mt-2">
                {profile.bio}
              </p>
            )}

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-portfolio-border/50 to-transparent" />

            {/* Links */}
            <LinkGrid links={profile.links} />

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-portfolio-border/50 to-transparent" />

            {/* Socials */}
            <SocialLinks socials={profile.socials} />

            {/* Footer */}
            <p className="text-center text-[10px] uppercase tracking-[0.15em] text-portfolio-muted/50 -mb-1">
              &copy; {new Date().getFullYear()} {profile.name}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
