'use client'

import React, { useEffect, useState } from 'react'
import { LogOut, Moon, Sun, Settings, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/context/theme-context'
import { motion } from 'framer-motion'

interface DashboardHeaderProps {
  userName: string
  userRole: string
  userAvatar: string
  onLogout: () => void
}

export default function DashboardHeader({
  userName,
  userRole,
  userAvatar,
  onLogout,
}: DashboardHeaderProps) {
  const { isDark, toggleTheme } = useTheme()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-40 backdrop-blur-lg bg-background/80 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between h-16 gap-4"
        >
          {/* Left Section - User Info */}
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/50 hover:border-primary transition-all shadow-md">
              <img
                src={userAvatar}
                alt={userName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block min-w-0">
              <p className="text-sm font-bold text-foreground truncate">{userName}</p>
              <p className="text-xs text-foreground/50 capitalize">{userRole}</p>
            </div>
          </div>

          {/* Right Section - Actions */}
          <div className="flex items-center gap-2">
            {/* Notification Bell */}
            <button className="p-2.5 hover:bg-primary/10 rounded-lg transition-all duration-200 text-foreground/70 hover:text-primary relative group">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
            </button>

            {/* Settings */}
            <button className="p-2.5 hover:bg-primary/10 rounded-lg transition-all duration-200 text-foreground/70 hover:text-primary hidden sm:block">
              <Settings className="w-5 h-5" />
            </button>

            {/* Theme Toggle */}
            {isMounted && (
              <button
                onClick={toggleTheme}
                className="p-2.5 hover:bg-primary/10 rounded-lg transition-all duration-200 text-foreground/70 hover:text-primary"
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            )}

            {/* Logout */}
            <Button
              onClick={onLogout}
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 text-foreground/70 hover:text-destructive hover:bg-destructive/10 font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
