import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

// Generate unique ticket ID
const generateTicketId = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `OWL-${timestamp}-${random}`
}

// Submit ticket
export const submitTicket = async (data: {
  studentName: string
  mobileNumber: string
  email: string
  queryTitle: string
  queryDescription: string
  attachmentUrls: string[]
}) => {
  try {
    const ticketId = generateTicketId()

    const { error } = await supabase
      .from('owl_tickets')
      .insert({
        ticket_id: ticketId,
        student_name: data.studentName,
        mobile_number: data.mobileNumber,
        email: data.email,
        query_title: data.queryTitle,
        query_description: data.queryDescription,
        attachment_urls: data.attachmentUrls,
        status: 'sent',
      })

    if (error) throw error

    return { ticketId }
  } catch (err) {
    console.error('Error submitting ticket:', err)
    throw err
  }
}

// Upload file to Supabase Storage
export const uploadFile = async (file: File): Promise<string> => {
  try {
    const fileName = `${Date.now()}-${file.name}`
    const { data, error } = await supabase
      .storage
      .from('owl-attachments')
      .upload(fileName, file)

    if (error) throw error

    const { data: publicUrl } = supabase
      .storage
      .from('owl-attachments')
      .getPublicUrl(fileName)

    return publicUrl.publicUrl
  } catch (err) {
    console.error('Error uploading file:', err)
    throw err
  }
}
