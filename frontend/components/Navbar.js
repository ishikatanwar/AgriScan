"use client"
import Link from "next/link"
import { supabase } from "../lib/supabaseClient"

export default function Navbar() {

  const logout = async () => {
    await supabase.auth.signOut()
    window.location.href = "/login"
  }

  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between">
      <h1 className="font-bold">AgriScan 🌿</h1>

      <div className="space-x-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/scan">Scan</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  )
}