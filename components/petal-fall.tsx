"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  rotation: number
  type: 'cherry' | 'leaf'
}

function CherryBlossomSVG({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2C12 2 8 6 8 10C8 14 12 16 12 16C12 16 16 14 16 10C16 6 12 2 12 2Z"
        fill="#F2C4CE"
        opacity="0.9"
      />
      <path
        d="M12 16C12 16 12 20 12 22"
        stroke="#C5DEC5"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  )
}

function LeafSVG({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2C6 6 4 12 6 18C8 16 10 14 12 14C14 14 16 16 18 18C20 12 18 6 12 2Z"
        fill="#C5DEC5"
        opacity="0.8"
      />
      <path
        d="M12 8V18"
        stroke="#A8C9A8"
        strokeWidth="0.5"
        opacity="0.6"
      />
    </svg>
  )
}

export function PetalFall() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const createPetals = () => {
      const newPetals: Petal[] = []
      for (let i = 0; i < 15; i++) {
        newPetals.push({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 10,
          duration: 12 + Math.random() * 8,
          size: 16 + Math.random() * 12,
          rotation: Math.random() * 360,
          type: Math.random() > 0.6 ? 'leaf' : 'cherry'
        })
      }
      setPetals(newPetals)
    }

    createPetals()

    const interval = setInterval(() => {
      createPetals()
    }, 20000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden="true">
      {petals.map((petal) => (
        <motion.div
          key={`${petal.id}-${petal.delay}`}
          className="absolute"
          style={{
            left: `${petal.left}%`,
            top: '-5%',
          }}
          initial={{ 
            y: -50, 
            x: 0, 
            rotate: petal.rotation,
            opacity: 0 
          }}
          animate={{ 
            y: '110vh',
            x: [0, 30, -20, 40, 0],
            rotate: petal.rotation + 720,
            opacity: [0, 1, 1, 1, 0]
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 5,
            ease: "linear",
            x: {
              duration: petal.duration,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          {petal.type === 'cherry' ? (
            <CherryBlossomSVG size={petal.size} />
          ) : (
            <LeafSVG size={petal.size} />
          )}
        </motion.div>
      ))}
    </div>
  )
}
