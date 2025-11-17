'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import TicketList from '@/components/admin/ticket-list'
import TicketDetail from '@/components/admin/ticket-detail'
import { checkAdminSession, adminLogout } from '@/lib/supabase/admin'

export default function AdminDashboardPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null)

  useEffect(() => {
    const verifyAuth = async () => {
      const authenticated = await checkAdminSession()
      if (!authenticated) {
        router.push('/admin/login')
      } else {
        setIsAuthenticated(true)
      }
      setLoading(false)
    }
    verifyAuth()
  }, [router])

  const handleLogout = async () => {
    await adminLogout()
    router.push('/admin/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🦉</div>
          <p className="text-muted-foreground">Loading Hogwarts Portal...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative elements */}
      <div className="fixed top-10 left-10 text-4xl float opacity-20">🕯️</div>
      <div className="fixed bottom-20 right-20 text-5xl float opacity-20" style={{ animationDelay: '1s' }}>🕯️</div>

      {/* Header */}
      <div className="bg-primary/5 border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🦉</span>
            <div>
              <h1 className="text-2xl font-bold text-primary">Hedwig Admin</h1>
              <p className="text-xs text-muted-foreground">Ticket Management System</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={handleLogout}
            className="border-primary text-primary hover:bg-primary/10"
          >
            Logout
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto p-4">
        {selectedTicket ? (
          <TicketDetail 
            ticketId={selectedTicket}
            onBack={() => setSelectedTicket(null)}
          />
        ) : (
          <TicketList onSelectTicket={setSelectedTicket} />
        )}
      </div>
    </div>
  )
}
