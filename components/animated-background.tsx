'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height

      // Apply subtle parallax effect
      const parallaxElements = containerRef.current.querySelectorAll('[data-parallax]')
      parallaxElements.forEach((element) => {
        const depth = parseFloat(element.getAttribute('data-parallax') || '1')
        const moveX = (x - 0.5) * depth * 20
        const moveY = (y - 0.5) * depth * 20
        ;(element as HTMLElement).style.transform = `translate(${moveX}px, ${moveY}px)`
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Animated gradient mesh background */}
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          background:
            'linear-gradient(135deg, #EE75AD 0%, rgba(238, 117, 173, 0.1) 25%, transparent 50%, rgba(242, 103, 105, 0.1) 75%, #F26769 100%)',
          backgroundSize: '400% 400%',
        }}
      />

      {/* Secondary gradient layer */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          backgroundPosition: ['100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          background:
            'radial-gradient(circle at 20% 50%, rgba(246, 219, 144, 0.1) 0%, transparent 50%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Glowing accents */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          background: 'radial-gradient(circle, #EE75AD, transparent)',
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.1, 1],
          x: [0, -30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          background: 'radial-gradient(circle, #F26769, transparent)',
        }}
      />

      {/* Light particle accents - parallax enabled */}
      <div data-parallax="0.5" className="absolute top-20 right-20">
        <div className="w-1 h-1 bg-primary rounded-full opacity-50" />
      </div>
      <div data-parallax="0.3" className="absolute bottom-32 left-32">
        <div className="w-2 h-2 bg-secondary rounded-full opacity-40" />
      </div>
      <div data-parallax="0.4" className="absolute top-1/2 right-1/4">
        <div className="w-1.5 h-1.5 bg-accent rounded-full opacity-30" />
      </div>
    </div>
  )
}
