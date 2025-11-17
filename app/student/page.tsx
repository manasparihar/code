'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import StudentForm from '@/components/student/student-form'
import TicketConfirmation from '@/components/student/ticket-confirmation'

export default function StudentPage() {
  const router = useRouter()
  const [ticketId, setTicketId] = useState<string | null>(null)
  const [formData, setFormData] = useState<any>(null)

  const handleFormSubmit = (data: any) => {
    setFormData(data)
    setTicketId(data.ticketId)
  }

  const handleReset = () => {
    setTicketId(null)
    setFormData(null)
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative floating candles */}
      <div className="fixed top-10 left-10 text-5xl float opacity-40">🕯️</div>
      <div className="fixed top-32 right-20 text-4xl float opacity-40" style={{ animationDelay: '1s' }}>🕯️</div>
      <div className="fixed bottom-32 left-1/3 text-5xl float opacity-40" style={{ animationDelay: '2s' }}>🕯️</div>

      {/* Background decorative owls */}
      <div className="fixed top-20 right-10 text-6xl opacity-10">🦉</div>
      <div className="fixed bottom-20 left-20 text-7xl opacity-10">🦉</div>

      <div className="max-w-2xl mx-auto p-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🦉</div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">Hedwig Forum</h1>
          <p className="text-muted-foreground">Send your queries via magical owl mail</p>
        </div>

        {/* Main content */}
        {ticketId ? (
          <TicketConfirmation 
            ticketId={ticketId} 
            formData={formData}
            onReset={handleReset}
          />
        ) : (
          <StudentForm onSubmitSuccess={handleFormSubmit} />
        )}

        {/* Back button */}
        {ticketId && (
          <div className="text-center mt-6">
            <Button 
              variant="outline"
              onClick={() => router.push('/')}
            >
              Back to Home
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
