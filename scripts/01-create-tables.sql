-- Create owl_tickets table for storing student queries
CREATE TABLE IF NOT EXISTS owl_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id TEXT UNIQUE NOT NULL,
  student_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT NOT NULL,
  query_title TEXT NOT NULL,
  query_description TEXT NOT NULL,
  status TEXT DEFAULT 'sent' CHECK (status IN ('sent', 'under review', 'replied')),
  admin_response TEXT,
  attachment_urls TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create admin_users table for authentication
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_owl_tickets_ticket_id ON owl_tickets(ticket_id);
CREATE INDEX IF NOT EXISTS idx_owl_tickets_email ON owl_tickets(email);
CREATE INDEX IF NOT EXISTS idx_owl_tickets_mobile ON owl_tickets(mobile_number);
CREATE INDEX IF NOT EXISTS idx_owl_tickets_status ON owl_tickets(status);
CREATE INDEX IF NOT EXISTS idx_owl_tickets_created_at ON owl_tickets(created_at);
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);

-- Insert default admin user (email: admin@gmail.com, password: Admin123@)
INSERT INTO admin_users (email, password_hash) VALUES 
  ('admin@gmail.com', '$2a$10$YourHashedPasswordHere')
ON CONFLICT DO NOTHING;
