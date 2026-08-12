import { useEffect, useState } from 'react'
import Landing from './components/Landing'
import Booking from './components/Booking'
import Dashboard from './components/Dashboard'
import { reservations } from './data'
import { detectSource } from './lib/utils'

export default function App() {
  const [view, setView] = useState('site') // 'site' | 'dashboard'
  const [booking, setBooking] = useState({ open: false, prefill: null })
  const [items, setItems] = useState(reservations)
  const source = detectSource()

  // Rezerwacja z witryny ląduje od razu w panelu kliniki — to jest sedno demo.
  const handleComplete = (reservation) => {
    setItems((prev) => [reservation, ...prev])
  }

  useEffect(() => {
    if (view === 'dashboard') window.scrollTo(0, 0)
  }, [view])

  return (
    <>
      {view === 'site' ? (
        <Landing
          source={source}
          onBook={(prefill) => setBooking({ open: true, prefill: prefill || null })}
          onDashboard={() => setView('dashboard')}
        />
      ) : (
        <Dashboard items={items} setItems={setItems} onBackToSite={() => setView('site')} />
      )}

      <Booking
        open={booking.open}
        prefill={booking.prefill}
        source={source}
        onClose={() => setBooking({ open: false, prefill: null })}
        onComplete={handleComplete}
      />
    </>
  )
}
