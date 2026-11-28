import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// On every page change: go back to the top and move keyboard focus to <main>,
// so screen reader users hear the new page content.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}
