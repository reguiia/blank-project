"use client"

import { useState } from "react"
import { supabaseBrowser } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { error } = await supabaseBrowser.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setError("Identifiants invalides.")
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm border rounded-xl p-6 shadow-sm">
        <h1 className="text-xl font-semibold mb-4">Connexion</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-sm block mb-1">Email</label>
            <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-sm block mb-1">Mot de passe</label>
            <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <button disabled={loading} className="btn w-full" type="submit">
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
        <p className="text-xs text-gray-500 mt-4">Accès fourni par un administrateur. Pas d'inscription publique.</p>
      </div>
    </div>
  )
}