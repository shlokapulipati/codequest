'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import createClient from '@/lib/supabase/client'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()      
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } }
    })

    if (error) { setError(error.message); setLoading(false) }
    else router.push('/dashboard')
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-8">
      <form onSubmit={handleSignup} className="w-full max-w-sm flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-2">Create account</h1>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <input type="text" placeholder="Your name" value={name}
          onChange={e => setName(e.target.value)} required
          className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30" />

        <input type="email" placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)} required
          className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30" />

        <input type="password" placeholder="Password (8+ chars)" value={password}
          onChange={e => setPassword(e.target.value)} required
          className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30" />

        <button type="submit" disabled={loading}
          className="bg-white text-black font-bold py-3 rounded-xl hover:bg-white/90 transition-all disabled:opacity-50">
          {loading ? 'Creating account…' : 'Create account →'}
        </button>

        <p className="text-center text-white/40 text-sm">
          Already have an account?<br/>
          <Link href="/auth/login" className="text-white hover:underline">Sign in</Link>
        </p>
      </form>
    </main>
  )
}
