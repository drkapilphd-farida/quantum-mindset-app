'use client'

import { useEffect } from 'react'
import { trackVisit } from '@/features/site-leads/client/track'

/** Counts one visit per browser tab to /4-day-class (see /admin/seat-leads). Renders nothing. */
export function ClassVisit(): null {
  useEffect(() => {
    trackVisit('hi')
  }, [])
  return null
}
