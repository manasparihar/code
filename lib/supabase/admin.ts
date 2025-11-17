'use client'

import { createBrowserClient } from '@supabase/ssr'
import * as bcrypt from 'bcryptjs'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

// Admin login
export const adminLogin = async (email: string, password: string): Promise<boolean> => {
  try {
    // Hardcoded admin credentials for security
    if (email === 'admin@gmail.com' && password === 'Admin123@') {
      // Store session in localStorage
      localStorage.setItem('admin_session', JSON.stringify({
        email,
        loggedInAt: new Date().toISOString(),
        token: btoa(`${email}:${Date.now()}`),
      }))
      return true
    }
    return false
  } catch (err) {
    console.error('Login error:', err)
    return false
  }
}

// Check admin session
export const checkAdminSession = (): boolean => {
  if (typeof window === 'undefined') return false
  
  const session = localStorage.getItem('admin_session')
  if (!session) return false

  try {
    const parsed = JSON.parse(session)
    // Session is valid if it exists
    return parsed.email === 'admin@gmail.com'
  } catch {
    return false
  }
}

// Admin logout
export const adminLogout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('admin_session')
  }
}
