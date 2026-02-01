'use client'

import React from "react"

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, Lock } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [adminCode, setAdminCode] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (adminCode !== 'ADMIN2024') {
      alert('Invalid admin access code')
      return
    }

    setLoading(true)

    try {
      const { success, user: loggedInUser, error } = await login(email, password)

      if (success && loggedInUser) {
        if (loggedInUser.role === 'ADMIN') {
          router.push('/dashboard/admin')
        } else {
          alert('Access denied. You do not have administrator privileges.')
        }
      } else {
        alert(error || 'Login failed. Please check your credentials.')
      }
    } catch (err) {
      alert('An error occurred during admin login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      <InteractiveCursor />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 md:px-12 md:py-6">
        <Link href="/" className="text-2xl font-bold gradient-text">
          Forum ENET&apos;COM
        </Link>
        <ThemeToggle />
      </nav>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Card Background */}
          <div className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8 md:p-10 space-y-8 shadow-xl">
            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Link href="/auth" className="text-muted-foreground hover:text-foreground">
                  ← Back
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="p-2 rounded-lg"
                  style={{
                    background: 'linear-gradient(to bottom right, #F26769, #FAAC68)',
                  }}
                >
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Admin Portal</h1>
                  <p className="text-sm text-muted-foreground">Authorized personnel only</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-2"
              >
                <Label htmlFor="email" className="text-base font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@enetcom.fr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 text-base"
                  data-cursor-hover
                />
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="space-y-2"
              >
                <Label htmlFor="password" className="text-base font-medium">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 text-base"
                  data-cursor-hover
                />
              </motion.div>

              {/* Admin Code Field */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-2"
              >
                <Label htmlFor="adminCode" className="text-base font-medium">
                  Admin Access Code
                </Label>
                <Input
                  id="adminCode"
                  type="password"
                  placeholder="Enter code"
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  required
                  className="h-11 text-base"
                  data-cursor-hover
                />
                <p className="text-xs text-muted-foreground">
                  Demo code: ADMIN2024
                </p>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-lg font-semibold text-white hover:shadow-lg transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(to bottom right, #F26769, #FAAC68)',
                }}
                data-cursor-hover
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    Access Admin Panel
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Security Notice */}
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <p className="text-xs text-muted-foreground">
                This portal is restricted to authorized administrators only. All access attempts are logged and monitored for security purposes.
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
