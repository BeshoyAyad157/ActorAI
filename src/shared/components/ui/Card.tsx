'use client'

import { HTMLAttributes, forwardRef } from 'react'
import { motion, MotionProps } from 'framer-motion'
import { clsx } from 'clsx'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  gold?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'none'
  animate?: boolean
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ hover = false, gold = false, padding = 'md', animate = false, children, className, ...props }, ref) => {
    const classes = clsx(
      'bg-void border rounded-xl transition-all duration-300',
      gold ? 'border-gold/20 bg-gold-subtle/20' : 'border-border',
      hover && 'hover:border-gold/30 hover:shadow-card-hover cursor-pointer',
      paddingStyles[padding],
      className
    )

    if (animate) {
      return (
        <motion.div
          ref={ref as React.Ref<HTMLDivElement>}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className={classes}
          {...(props as MotionProps)}
        >
          {children}
        </motion.div>
      )
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
