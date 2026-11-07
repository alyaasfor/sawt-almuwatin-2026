// K1 — Button

import { Link } from 'react-router-dom'

const BASE = 'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap outline-none focus-visible:shadow-focus disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-disabled-text'

// Height, padding, text size and radius
const SIZES = {
  xl: 'h-13 rounded-full px-7 text-body-lg',
  lg: 'h-11 rounded-btn px-5 text-body-lg',
  md: 'h-10 rounded-btn px-4 text-btn',
  sm: 'h-8 rounded-lg px-3 text-table',
}

// Colors; hover only while enabled
const VARIANTS = {
  primary: 'bg-forest-500 text-white not-disabled:hover:bg-forest-700',
  secondary: 'border border-forest-500 bg-white text-forest-500 not-disabled:hover:bg-forest-50 not-disabled:active:bg-forest-100',
  danger: 'bg-umber-500 text-white not-disabled:hover:bg-umber-700',
  dangerOutline: 'border border-umber-500 bg-white text-umber-500 not-disabled:hover:bg-umber-50',
  highlight: 'bg-wheat-400 text-forest-900 not-disabled:hover:bg-wheat-600',
  light: 'border border-white text-white not-disabled:hover:bg-white/10',
  link: 'text-btn text-forest-500 underline not-disabled:hover:text-forest-700',
}

// Renders a link when «to» is given, otherwise a button; unknown size or variant falls back to the default
export default function Button({ to, variant = 'primary', size = 'md', className = '', ...props }) {
  const sizeClasses = variant === 'link' ? '' : (SIZES[size] ?? SIZES.md)
  const classes = `${BASE} ${sizeClasses} ${VARIANTS[variant] ?? VARIANTS.primary} ${className}`

  return to ? <Link to={to} className={classes} {...props} /> : <button type="button" className={classes} {...props} />
}