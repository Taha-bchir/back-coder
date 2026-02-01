'use client'

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Briefcase, GraduationCap } from 'lucide-react'

export default function AuthPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<'student' | 'company' | null>(null)

  const roles = [
    {
      id: 'student',
      title: 'Student',
      description: 'Find internships, summer jobs, and career opportunities',
      icon: GraduationCap,
      gradient: 'linear-gradient(to bottom right, #EE75AD, #F6DB90)',
    },
    {
      id: 'company',
      title: 'Company',
      description: 'Post opportunities and recruit top talent',
      icon: Briefcase,
      gradient: 'linear-gradient(to bottom right, #F26769, #FAAC68)',
    },
  ]

  const handleRoleSelect = (role: 'student' | 'company') => {
    setSelectedRole(role)
    setTimeout(() => {
      router.push(`/auth/login?role=${role}`)
    }, 600)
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
          className="max-w-4xl w-full space-y-8"
        >
          <div className="text-center space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-balance">
              Choose Your Role
            </h1>
            <p className="text-lg text-muted-foreground">
              Select how you&apos;d like to use the platform
            </p>
          </div>

          {/* Role Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {roles.map((role) => {
              const Icon = role.icon
              const isSelected = selectedRole === role.id
              
              return (
                <motion.button
                  key={role.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleRoleSelect(role.id as 'student' | 'company')}
                  disabled={selectedRole !== null && !isSelected}
                  className="group relative overflow-hidden rounded-2xl p-8 text-left transition-all duration-300 disabled:opacity-50"
                  data-cursor-hover
                >
                  {/* Background Gradient */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                    style={{ background: role.gradient }}
                  />

                  {/* Border */}
                  <div
                    className={`absolute inset-0 rounded-2xl border-2 ${
                      isSelected ? 'border-primary' : 'border-border group-hover:border-primary/50'
                    } transition-all duration-300`}
                  />

                  {/* Content */}
                  <div className="relative z-10 space-y-4">
                    <motion.div
                      animate={{
                        scale: isSelected ? 1.2 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="w-fit p-3 rounded-xl"
                      style={{ background: role.gradient }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>

                    <div>
                      <h3 className="text-2xl font-bold">{role.title}</h3>
                      <p className="text-muted-foreground mt-2 leading-relaxed">
                        {role.description}
                      </p>
                    </div>

                    <motion.div
                      animate={{
                        opacity: isSelected ? 1 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2 text-primary font-medium"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      Selected
                    </motion.div>
                  </div>

                  {/* Loading indicator */}
                  {isSelected && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      animate={{
                        backgroundPosition: ['0% 0%', '100% 100%'],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        repeatType: 'reverse',
                      }}
                      style={{
                        background: `linear-gradient(90deg, transparent, rgba(238, 117, 173, 0.2), transparent)`,
                        backgroundSize: '200% 100%',
                      }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>

          {/* Admin Portal Link */}
          <div className="text-center pt-8">
            <p className="text-sm text-muted-foreground mb-3">
              Admin access?
            </p>
            <Link href="/auth/admin" className="text-primary hover:underline font-medium">
              Go to Admin Portal
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
