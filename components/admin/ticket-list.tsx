'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { getAllTickets } from '@/lib/supabase/tickets'

interface Ticket {
  id: string
  ticket_id: string
  student_name: string
  email: string
  mobile_number: string
  query_title: string
  status: 'sent' | 'under review' | 'replied'
  created_at: string
}

interface TicketListProps {
  onSelectTicket: (ticketId: string) => void
}

export default function TicketList({ onSelectTicket }: TicketListProps) {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'sent' | 'under review' | 'replied'>('all')

  useEffect(() => {
    loadTickets()
  }, [])

  const loadTickets = async () => {
    setLoading(true)
    try {
      const data = await getAllTickets()
      setTickets(data)
    } catch (err) {
      console.error('Failed to load tickets:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = 
      ticket.ticket_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.mobile_number.includes(searchTerm) ||
      ticket.student_name.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-300 dark:border-blue-700'
      case 'under review':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700'
      case 'replied':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-300 dark:border-green-700'
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-300'
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="parchment border border-border p-6">
        <h2 className="text-lg font-semibold text-primary mb-4">Search & Filter</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Search</label>
            <Input
              type="text"
              placeholder="Search by Ticket ID, Email, Mobile, or Name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-background border-input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Filter by Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="sent">Sent</option>
              <option value="under review">Under Review</option>
              <option value="replied">Replied</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            Showing {filteredTickets.length} of {tickets.length} tickets
          </p>
          <Button 
            variant="outline"
            onClick={loadTickets}
            className="border-primary text-primary hover:bg-primary/10"
          >
            Refresh
          </Button>
        </div>
      </Card>

      {/* Tickets list */}
      {loading ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-3 animate-bounce">🦉</div>
          <p className="text-muted-foreground">Loading owl tickets...</p>
        </div>
      ) : filteredTickets.length === 0 ? (
        <Card className="parchment border border-border p-8 text-center">
          <p className="text-lg text-muted-foreground mb-2">No tickets found</p>
          <p className="text-sm text-muted-foreground">
            {tickets.length === 0 ? 'No queries have been submitted yet' : 'Try adjusting your search or filters'}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredTickets.map(ticket => (
            <Card 
              key={ticket.id}
              className="parchment border border-border p-4 hover:border-primary/50 cursor-pointer transition"
              onClick={() => onSelectTicket(ticket.ticket_id)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">🦉</span>
                    <code className="text-sm font-mono text-primary font-medium">{ticket.ticket_id}</code>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{ticket.query_title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{ticket.student_name} • {ticket.email}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(ticket.created_at).toLocaleDateString()} • {ticket.mobile_number}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded border text-sm font-medium whitespace-nowrap ${getStatusColor(ticket.status)}`}>
                  {ticket.status}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
