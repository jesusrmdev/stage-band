import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/auth'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const register = useAuthStore((s) => s.register)
  const navigate = useNavigate()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      await register(email, password, name)
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Register failed')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-stage-bg p-4">
      <div className="w-full max-w-sm">
        <img src="/logo.png" alt="StageBand" className="mx-auto mb-12 w-16" />

        <form onSubmit={handleSubmit}>
          <h1 className="mb-1 text-xl text-stage-text">Create account</h1>
          <p className="mb-8 text-sm text-stage-muted">Join StageBand</p>

          {error && (
            <p className="mb-6 text-sm text-red-400">{error}</p>
          )}

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-5 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-5 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-10 w-full border-b border-stage-border bg-transparent px-1 pb-2 text-stage-text outline-none transition-colors focus:border-stage-gold"
            required
          />
          <button
            type="submit"
            className="w-full rounded-full bg-stage-gold px-4 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
          >
            Create account
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-stage-muted">
          Already a member?{' '}
          <Link to="/login" className="text-stage-gold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
