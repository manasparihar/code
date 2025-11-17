import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Decorative floating candles */}
      <div className="fixed top-10 left-10 text-4xl float opacity-50">🕯️</div>
      <div className="fixed top-20 right-20 text-5xl float opacity-50" style={{ animationDelay: '1s' }}>🕯️</div>
      <div className="fixed bottom-20 left-1/4 text-4xl float opacity-50" style={{ animationDelay: '2s' }}>🕯️</div>

      <Card className="parchment max-w-md w-full border-2 border-primary/30">
        <div className="p-8 text-center space-y-6">
          <div className="text-6xl mb-4">🦉</div>
          
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-primary">Hedwig Forum</h1>
            <p className="text-primary/70">Send your queries through magical owl mail</p>
          </div>

          <p className="text-sm text-foreground/70 leading-relaxed">
            Welcome to the Hedwig Forum - where your messages travel via magical owls to reach the Hogwarts administration.
          </p>

          <div className="space-y-3 pt-4">
            <Link href="/student" className="block">
              <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Submit a Query
              </Button>
            </Link>

            <Link href="/admin/login" className="block">
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                Admin Login
              </Button>
            </Link>
          </div>

          <p className="text-xs text-muted-foreground pt-4">
            ✨ Crafted with magic at Hogwarts ✨
          </p>
        </div>
      </Card>
    </div>
  )
}
