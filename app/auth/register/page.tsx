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
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { apiClient } from '@/lib/api-client'

export default function RegisterPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get('role') || 'student'

  const [formData, setFormData] = useState({
    name: '',
    companyDescription: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters')
      return
    }

    if (role === 'company' && !formData.companyDescription?.trim()) {
      alert('Company description is required')
      return
    }

    setLoading(true)

    try {
      const response = await apiClient.register({
        email: formData.email,
        password: formData.password,
        role: role.toUpperCase() as any, // Converts 'student' to 'STUDENT'
        companyName: role === 'company' ? formData.name : undefined,
        companyDescription: role === 'company' ? formData.companyDescription : undefined,
      })

      if (response.success) {
        setSuccess(true)
        setTimeout(() => {
          router.push(`/auth/login?role=${role}`)
        }, 2000)
      } else {
        alert(response.error || 'Registration failed')
      }
    } catch (err) {
      alert('An error occurred during registration')
    } finally {
      setLoading(false)
    }
  }

  const roleLabel = role === 'student' ? 'Student' : 'Company'

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      <InteractiveCursor />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 md:px-12 md:py-6">
        <Link href="/" className="text-2xl font-bold gradient-text">
          LINKED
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
          {/* Success State */}
          {success && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8 md:p-10 space-y-6 shadow-xl text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6 }}
                className="flex justify-center"
              >
                <div
                  className="p-4 rounded-full"
                  style={{
                    background: 'linear-gradient(to bottom right, #EE75AD, #F6DB90)',
                  }}
                >
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
              </motion.div>
              <div>
                <h2 className="text-2xl font-bold">Welcome!</h2>
                <p className="text-muted-foreground mt-2">
                  Your account has been created successfully. Redirecting to login...
                </p>
              </div>
            </motion.div>
          )}

          {/* Registration Form */}
          {!success && (
            <div className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8 md:p-10 space-y-8 shadow-xl">
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Link href="/auth" className="text-muted-foreground hover:text-foreground">
                    ← Back
                  </Link>
                </div>
                <h1 className="text-3xl font-bold">Create Account</h1>
                <p className="text-muted-foreground">
                  Join as a <span className="font-semibold">{roleLabel}</span>
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <Label htmlFor="name" className="text-base font-medium">
                    {role === 'student' ? 'Full Name' : 'Company Name'}
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder={role === 'student' ? 'John Doe' : 'Tech Corp'}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="h-11 text-base"
                    data-cursor-hover
                  />
                </motion.div>

                {/* Company Description - only for company role */}
                {role === 'company' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="companyDescription" className="text-base font-medium">
                      Company Description
                    </Label>
                    <Input
                      id="companyDescription"
                      name="companyDescription"
                      type="text"
                      placeholder="Brief description of your company"
                      value={formData.companyDescription}
                      onChange={handleChange}
                      required
                      className="h-11 text-base"
                      data-cursor-hover
                    />
                  </motion.div>
                )}

                {/* Email Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="space-y-2"
                >
                  <Label htmlFor="email" className="text-base font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="h-11 text-base"
                    data-cursor-hover
                  />
                </motion.div>

                {/* Password Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-2"
                >
                  <Label htmlFor="password" className="text-base font-medium">
                    Password
                  </Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="h-11 text-base"
                    data-cursor-hover
                  />
                </motion.div>

                {/* Confirm Password Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="space-y-2"
                >
                  <Label htmlFor="confirmPassword" className="text-base font-medium">
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="h-11 text-base"
                    data-cursor-hover
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-lg font-semibold text-white gradient-primary hover:shadow-lg transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 flex items-center justify-center gap-2"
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
                      Create Account
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Footer */}
              <div className="text-center space-y-3">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <Link href={`/auth/login?role=${role}`} className="text-primary hover:underline font-medium">
                    Sign In
                  </Link>
                </p>
                <p className="text-xs text-muted-foreground">
                  By registering, you agree to our{' '}
                  <Link href="/terms" className="text-primary hover:underline">
                    Terms of Service
                  </Link>
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
