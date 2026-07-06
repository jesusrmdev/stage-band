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
    <div className="flex min-h-screen items-center justify-center bg-neutral-950">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg bg-neutral-900 p-8"
      >
        <img src="/logo.png" alt="StageBand" className="mx-auto mb-6 w-20" />
        <h1 className="mb-6 text-2xl font-bold text-white">Create account</h1>

        {error && (
          <p className="mb-4 text-sm text-red-400">{error}</p>
        )}

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-3 w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 text-white outline-none focus:border-amber-500"
          required
        />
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
          Create account
        </button>

        <p className="mt-4 text-center text-sm text-neutral-400">
          Already have an account?{' '}
          <Link to="/login" className="text-amber-500 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  )
}
