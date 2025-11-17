'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { getTicketById, updateTicketStatus, addAdminResponse } from '@/lib/supabase/tickets'

interface TicketDetailProps {
  ticketId: string
  onBack: () => void
}

interface Ticket {
  id: string
  ticket_id: string
  student_name: string
  email: string
  mobile_number: string
  query_title: string
  query_description: string
  status: 'sent' | 'under review' | 'replied'
  admin_response: string | null
  attachment_urls: string[]
  created_at: string
  updated_at: string
}

export default function TicketDetail({ ticketId, onBack }: TicketDetailProps) {
  const [ticket, setTicket] = useState<Ticket | null>(null)
  const [loading, setLoading] = useState(true)
  const [response, setResponse] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadTicket()
  }, [ticketId])

  const loadTicket = async () => {
    setLoading(true)
    try {
      const data = await getTicketById(ticketId)
      setTicket(data)
      setResponse(data.admin_response || '')
    } catch (err) {
      console.error('Failed to load ticket:', err)
      setError('Failed to load ticket details')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (newStatus: 'sent' | 'under review' | 'replied') => {
    if (!ticket) return
    
    try {
      await updateTicketStatus(ticketId, newStatus)
      setTicket({ ...ticket, status: newStatus })
    } catch (err) {
      console.error('Failed to update status:', err)
      setError('Failed to update ticket status')
    }
  }

  const handleSubmitResponse = async () => {
    if (!ticket || !response.trim()) {
      setError('Please enter a response')
      return
    }

    setSubmitting(true)
    try {
      await addAdminResponse(ticketId, response)
      setTicket({ ...ticket, admin_response: response, status: 'replied' })
      setError('')
    } catch (err) {
      console.error('Failed to submit response:', err)
      setError('Failed to submit response')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-3 animate-bounce">🦉</div>
        <p className="text-muted-foreground">Loading ticket details...</p>
      </div>
    )
  }

  if (!ticket) {
    return (
      <Card className="parchment border border-border p-8 text-center">
        <p className="text-lg text-red-600 dark:text-red-400 mb-4">Ticket not found</p>
        <Button onClick={onBack} variant="outline">
          Back to Tickets
        </Button>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <Button onClick={onBack} variant="outline">
          ← Back to Tickets
        </Button>
        <span className="text-2xl">🦉</span>
      </div>

      {/* Ticket info */}
      <Card className="parchment border-2 border-primary/30 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Ticket ID</p>
            <code className="text-lg font-mono font-bold text-primary">{ticket.ticket_id}</code>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Status</p>
            <div className="flex flex-wrap gap-2">
              {(['sent', 'under review', 'replied'] as const).map(status => (
                <Button
                  key={status}
                  variant={ticket.status === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleStatusChange(status)}
                  className={ticket.status === status ? 'bg-primary text-primary-foreground' : ''}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Student Name</p>
            <p className="font-medium text-foreground">{ticket.student_name}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Email</p>
              <a href={`mailto:${ticket.email}`} className="text-primary hover:underline">
                {ticket.email}
              </a>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Mobile</p>
              <a href={`tel:${ticket.mobile_number}`} className="text-primary hover:underline">
                {ticket.mobile_number}
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Query Title</p>
            <p className="font-medium text-foreground text-lg">{ticket.query_title}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Query Description</p>
            <div className="bg-background border border-border rounded-lg p-4 max-h-60 overflow-y-auto">
              <p className="text-foreground whitespace-pre-wrap text-sm">{ticket.query_description}</p>
            </div>
          </div>

          {ticket.attachment_urls.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground mb-2">Attachments</p>
              <div className="space-y-2">
                {ticket.attachment_urls.map((url, idx) => (
                  <a 
                    key={idx} 
                    href={url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block px-3 py-1 bg-background border border-border rounded text-sm text-primary hover:bg-primary hover:text-primary-foreground transition truncate"
                  >
                    📎 Attachment {idx + 1}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="text-xs text-muted-foreground">
            Submitted: {new Date(ticket.created_at).toLocaleString()}
          </div>
        </div>
      </Card>

      {/* Response section */}
      <Card className="parchment border-2 border-secondary/30 p-6">
        <h3 className="text-lg font-semibold text-primary mb-4">Admin Response</h3>

        {ticket.admin_response ? (
          <div className="bg-background border border-border rounded-lg p-4 mb-4">
            <p className="text-sm text-foreground whitespace-pre-wrap">{ticket.admin_response}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Last updated: {new Date(ticket.updated_at).toLocaleString()}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground mb-4">No response yet</p>
        )}

        <div className="space-y-3">
          <Textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Type your response here..."
            rows={5}
            className="bg-background border-input resize-none"
          />
          <Button
            onClick={handleSubmitResponse}
            disabled={submitting || !response.trim()}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full"
          >
            {submitting ? 'Sending Response...' : 'Send Response via Hedwig 🦉'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
