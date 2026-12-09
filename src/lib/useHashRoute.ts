import { useEffect, useState } from 'react'

// A tiny router: "#/champion" -> "champion". Hash URLs work on any static host
// without server config, and links like site.pages.dev/#/champion can be shared.
const read = () => window.location.hash.replace(/^#\/?/, '')

export function useHashRoute(): string {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
