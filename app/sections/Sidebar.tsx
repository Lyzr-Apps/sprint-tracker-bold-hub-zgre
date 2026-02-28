'use client'

import { LayoutDashboard, User, Timer, Dumbbell, Heart, Zap, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export type SectionKey = 'dashboard' | 'profile' | 'sprint' | 'strength' | 'wellness'

interface SidebarProps {
  activeSection: SectionKey
  setActiveSection: (section: SectionKey) => void
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
}

const navItems: { key: SectionKey; label: string; icon: React.ReactNode }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
  { key: 'profile', label: 'Athlete Profile', icon: <User className="h-5 w-5" /> },
  { key: 'sprint', label: 'Sprint Data', icon: <Timer className="h-5 w-5" /> },
  { key: 'strength', label: 'Strength Profile', icon: <Dumbbell className="h-5 w-5" /> },
  { key: 'wellness', label: 'Wellness & Recovery', icon: <Heart className="h-5 w-5" /> },
]

export default function Sidebar({ activeSection, setActiveSection, mobileOpen, setMobileOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile hamburger */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="bg-card border-border"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Overlay on mobile */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 flex flex-col bg-card border-r border-border transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Logo area */}
        <div className="p-6 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl flex items-center justify-center bg-accent/20">
            <Zap className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-tight text-foreground">SprintForge</h1>
            <p className="text-xs text-muted-foreground">Performance Tracker</p>
          </div>
        </div>

        <Separator className="mx-4" />

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.key
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActiveSection(item.key)
                  setMobileOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? 'bg-accent/15 text-accent shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'}`}
              >
                <span className={isActive ? 'text-accent' : ''}>{item.icon}</span>
                {item.label}
                {isActive && <div className="ml-auto h-2 w-2 rounded-full bg-accent" />}
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">Sprint Training AI</p>
        </div>
      </aside>
    </>
  )
}
