'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export function InteractiveCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorCircleRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })

      // Parallax effect on hover targets
      const hoverable = document.querySelectorAll('button, a, [data-cursor-hover]')
      hoverable.forEach((element) => {
        const rect = element.getBoundingClientRect()
        const isNear =
          e.clientX > rect.left - 50 &&
          e.clientX < rect.right + 50 &&
          e.clientY > rect.top - 50 &&
          e.clientY < rect.bottom + 50

        if (isNear) {
          setIsHovering(true)
        }
      })
    }

    const handleMouseLeave = () => {
      setIsHovering(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="pointer-events-none fixed z-50 flex items-center justify-center"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div className="h-2 w-2 bg-primary rounded-full" />
      </motion.div>

      <motion.div
        ref={cursorCircleRef}
        className="pointer-events-none fixed z-40 border border-primary rounded-full mix-blend-multiply"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          width: isHovering ? 64 : 32,
          height: isHovering ? 64 : 32,
          opacity: isHovering ? 0.8 : 0.5,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 30,
          mass: 0.8,
        }}
      />
    </>
  )
}
