'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { uploadFile, submitTicket } from '@/lib/supabase/client'

interface StudentFormProps {
  onSubmitSuccess: (data: any) => void
}

export default function StudentForm({ onSubmitSuccess }: StudentFormProps) {
  const [formData, setFormData] = useState({
    studentName: '',
    mobileNumber: '',
    email: '',
    queryTitle: '',
    queryDescription: '',
  })
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.currentTarget.files || [])
    setFiles(selectedFiles)
  }

  const validateForm = (): boolean => {
    if (!formData.studentName.trim()) {
      setError('Please enter your name')
      return false
    }
    if (!formData.mobileNumber.trim() || !/^\d{10,}$/.test(formData.mobileNumber.replace(/\D/g, ''))) {
      setError('Please enter a valid mobile number')
      return false
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address')
      return false
    }
    if (!formData.queryTitle.trim()) {
      setError('Please enter a query title')
      return false
    }
    if (!formData.queryDescription.trim()) {
      setError('Please enter a query description')
      return false
    }
    if (files.length > 5) {
      setError('Maximum 5 attachments allowed')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      // Upload files if any
      let attachmentUrls: string[] = []
      if (files.length > 0) {
        attachmentUrls = await Promise.all(
          files.map(file => uploadFile(file))
        )
      }

      // Submit ticket
      const result = await submitTicket({
        studentName: formData.studentName,
        mobileNumber: formData.mobileNumber,
        email: formData.email,
        queryTitle: formData.queryTitle,
        queryDescription: formData.queryDescription,
        attachmentUrls,
      })

      if (result.ticketId) {
        onSubmitSuccess({
          ...formData,
          ticketId: result.ticketId,
          attachmentUrls,
        })
      } else {
        setError('Failed to submit ticket. Please try again.')
      }
    } catch (err) {
      console.error('Form submission error:', err)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="parchment border-2 border-primary/30 p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Error message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Student Name */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">Your Name</label>
          <Input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            className="bg-background border-input"
            disabled={loading}
          />
        </div>

        {/* Mobile Number */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">Mobile Number</label>
          <Input
            type="tel"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleInputChange}
            placeholder="Enter your mobile number"
            className="bg-background border-input"
            disabled={loading}
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">Email Address</label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email address"
            className="bg-background border-input"
            disabled={loading}
          />
        </div>

        {/* Query Title */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">Query Title</label>
          <Input
            type="text"
            name="queryTitle"
            value={formData.queryTitle}
            onChange={handleInputChange}
            placeholder="Brief title of your query"
            className="bg-background border-input"
            disabled={loading}
          />
        </div>

        {/* Query Description */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">Detailed Description</label>
          <Textarea
            name="queryDescription"
            value={formData.queryDescription}
            onChange={handleInputChange}
            placeholder="Describe your query in detail..."
            rows={5}
            className="bg-background border-input resize-none"
            disabled={loading}
          />
        </div>

        {/* File Attachments */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">Attachments (Optional)</label>
          <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 text-center hover:border-primary/50 transition">
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
              id="file-input"
              disabled={loading}
              accept="*/*"
            />
            <label htmlFor="file-input" className="cursor-pointer block">
              <div className="text-2xl mb-2">📎</div>
              <p className="text-sm text-muted-foreground">
                {files.length > 0 
                  ? `${files.length} file(s) selected` 
                  : 'Click to select or drag files here'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Max 5 files</p>
            </label>
          </div>
          {files.length > 0 && (
            <div className="space-y-2">
              {files.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between bg-background p-2 rounded border border-border">
                  <span className="text-sm text-foreground truncate">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-medium py-2"
          disabled={loading}
        >
          {loading ? 'Sending via Owl... 🦉' : 'Send Query via Hedwig 🦉'}
        </Button>

        <p className="text-xs text-muted-foreground text-center pt-2">
          Your query will be processed by Hogwarts administration
        </p>
      </form>
    </Card>
  )
}
