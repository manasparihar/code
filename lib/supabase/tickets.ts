import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

// Get all tickets
export const getAllTickets = async () => {
  try {
    const { data, error } = await supabase
      .from('owl_tickets')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  } catch (err) {
    console.error('Error fetching tickets:', err)
    throw err
  }
}

// Get ticket by ID
export const getTicketById = async (ticketId: string) => {
  try {
    const { data, error } = await supabase
      .from('owl_tickets')
      .select('*')
      .eq('ticket_id', ticketId)
      .single()

    if (error) throw error
    return data
  } catch (err) {
    console.error('Error fetching ticket:', err)
    throw err
  }
}

// Update ticket status
export const updateTicketStatus = async (ticketId: string, status: 'sent' | 'under review' | 'replied') => {
  try {
    const { error } = await supabase
      .from('owl_tickets')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('ticket_id', ticketId)

    if (error) throw error
  } catch (err) {
    console.error('Error updating ticket status:', err)
    throw err
  }
}

// Add admin response
export const addAdminResponse = async (ticketId: string, response: string) => {
  try {
    const { error } = await supabase
      .from('owl_tickets')
      .update({ 
        admin_response: response, 
        status: 'replied',
        updated_at: new Date().toISOString() 
      })
      .eq('ticket_id', ticketId)

    if (error) throw error
  } catch (err) {
    console.error('Error adding response:', err)
    throw err
  }
}
