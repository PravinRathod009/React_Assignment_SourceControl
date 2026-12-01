import { useEffect, useRef, useState } from 'react'
import { CircleCheck, CloudOff, RefreshCw, Wifi } from 'lucide-react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useOnlineStatus } from '../../hooks/useOnlineStatus'

/**
 * Small toast at the bottom of the screen that tells the visitor:
 *   - "New version available"  (with a Reload button)      <- service worker found an update
 *   - "You're offline"                                     <- connection lost, saved copy is showing
 *   - "Back online"                                        <- connection returned
 *   - "Ready to work offline"                              <- first visit finished saving the site
 */
export default function PwaStatus() {
  const online = useOnlineStatus()
  const [backOnline, setBackOnline] = useState(false)
  const wasOnline = useRef(online)

  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      // look for a new version once an hour while the tab stays open
      if (reg) setInterval(() => { if (navigator.onLine) reg.update() }, 60 * 60 * 1000)
    },
  })

  useEffect(() => {
    if (!wasOnline.current && online) {
      setBackOnline(true)
      const t = setTimeout(() => setBackOnline(false), 2600)
      wasOnline.current = online
      return () => clearTimeout(t)
    }
    wasOnline.current = online
  }, [online])

  useEffect(() => {
    if (!offlineReady) return
    const t = setTimeout(() => setOfflineReady(false), 4500)
    return () => clearTimeout(t)
  }, [offlineReady, setOfflineReady])

  let view = null
  if (needRefresh) view = { icon: <RefreshCw size={15} className="text-goldsoft" />, text: 'A new version is available.', action: 'Reload', onAction: () => updateServiceWorker(true) }
  else if (!online) view = { icon: <CloudOff size={15} className="text-amber-300" />, text: 'You’re offline — showing the saved version.' }
  else if (backOnline) view = { icon: <Wifi size={15} className="text-emerald-400" />, text: 'Back online.' }
  else if (offlineReady) view = { icon: <CircleCheck size={15} className="text-emerald-400" />, text: 'Ready to work offline.' }

  if (!view) return null
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4">
      <div className="pointer-events-auto flex animate-pop items-center gap-2.5 rounded-full border border-white/10 bg-night/95 py-2 pl-4 pr-2 text-[13px] text-white shadow-lift backdrop-blur">
        {view.icon}
        <span>{view.text}</span>
        {view.action ? (
          <button type="button" onClick={view.onAction} className="rounded-full bg-goldsoft px-3 py-1 text-[12px] font-semibold text-night transition hover:brightness-105">{view.action}</button>
        ) : <span className="w-2" />}
      </div>
    </div>
  )
}
