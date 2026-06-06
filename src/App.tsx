import { useEffect, useState } from 'react'
import SpecialChars from './SpecialChars'
import { Toaster } from '@/components/ui/sonner'

export default function App() {
  const FEATURE_CODE = 'lz-special-chars'
  const [route, setRoute] = useState('')

  useEffect(() => {
    // Check if running in ZTools environment
    if (window.ztools) {
      window.ztools.onPluginEnter((action) => {
        setRoute(action.code)
      })
      window.ztools.onPluginOut(() => {
        setRoute('')
      })
    } else {
      // Fallback for browser preview
      setRoute(FEATURE_CODE)
    }
  }, [])

  if (route === FEATURE_CODE) {
    return (
      <>
        <SpecialChars />
        <Toaster />
      </>
    )
  }

  return null
}
