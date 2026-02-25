// app/login/page.js
"use client"
import { useState } from "react"
import { supabase } from "../../lib/supabaseClient"
import { useRouter } from "next/navigation"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = async () => {
    await supabase.auth.signInWithPassword({ email, password })
    router.push("/dashboard")
  }

  return (
    <div className="p-10">
      <h2 className="text-2xl">Login</h2>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} className="border p-2 block my-2"/>
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} className="border p-2 block my-2"/>
      <button onClick={handleLogin} className="bg-green-600 text-white px-4 py-2">Login</button>
    </div>
  )
}