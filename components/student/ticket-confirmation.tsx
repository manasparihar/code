'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

interface TicketConfirmationProps {
  ticketId: string
  formData: any
  onReset: () => void
}

export default function TicketConfirmation({ ticketId, formData, onReset }: TicketConfirmationProps) {
  return (
    <div className="space-y-4">
      {/* Success card */}
      <Card className="parchment border-2 border-green-500/50 bg-green-50 dark:bg-green-900/20 p-8">
        <div className="text-center space-y-4">
          <div className="text-6xl animate-bounce">🦉</div>
          <h2 className="text-2xl md:text-3xl font-bold text-green-700 dark:text-green-400">Query Sent Successfully!</h2>
          <p className="text-green-600 dark:text-green-300">Your owl has taken flight with your message</p>
        </div>
      </Card>

      {/* Ticket ID card */}
      <Card className="parchment border-2 border-primary/30 p-6 md:p-8">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-primary">Your Owl Ticket ID</h3>
          
          <div className="bg-background border-2 border-primary rounded-lg p-4 text-center">
            <p className="text-xs text-muted-foreground mb-2">Ticket ID</p>
            <p className="text-2xl md:text-3xl font-bold text-primary font-mono break-all">{ticketId}</p>
          </div>

          <p className="text-sm text-muted-foreground">
            <strong>Save this ID</strong> for tracking your query. Share it with support if needed.
          </p>

          {/* Query summary */}
          <div className="bg-background rounded-lg p-4 space-y-2 border border-border">
            <div>
              <p className="text-xs text-muted-foreground">Submitted by</p>
              <p className="font-medium text-foreground">{formData.studentName}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium text-foreground">{formData.email}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Query Title</p>
              <p className="font-medium text-foreground">{formData.queryTitle}</p>
            </div>
            {formData.attachmentUrls?.length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground">Attachments</p>
                <p className="font-medium text-foreground">{formData.attachmentUrls.length} file(s)</p>
              </div>
            )}
          </div>

          {/* Next steps */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <strong>Next Steps:</strong> Our administrators will review your query and respond as soon as possible. You can track your ticket status using the ID above.
            </p>
          </div>
        </div>
      </Card>

      {/* Action buttons */}
      <div className="flex flex-col md:flex-row gap-3">
        <Button
          onClick={onReset}
          className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
        >
          Submit Another Query
        </Button>
        <Link href="/" className="flex-1">
          <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}
