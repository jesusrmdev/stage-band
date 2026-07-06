import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg bg-neutral-900 p-8"
      >
        <img src="/logo.png" alt="StageBand" className="mx-auto mb-6 w-20" />
        <h1 className="mb-6 text-2xl font-bold text-white">Sign in</h1>

        {error && (
          <p className="mb-4 text-sm text-red-400">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-3 w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 text-white outline-none focus:border-amber-500"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 text-white outline-none focus:border-amber-500"
          required
        />
        <button
          type="submit"
          className="w-full rounded bg-amber-500 px-4 py-2 font-semibold text-black hover:bg-amber-400"
        >
          Sign in
        </button>

        <p className="mt-4 text-center text-sm text-neutral-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-amber-500 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}
