// app/page.js
import Link from "next/link"

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-green-100">
      <h1 className="text-4xl font-bold">AgriScan 🌿</h1>
      <p className="mt-4">AI Crop Disease Detection</p>

      <div className="mt-6 space-x-4">
        <Link href="/login" className="bg-green-600 text-white px-4 py-2 rounded">Login</Link>
        <Link href="/signup" className="bg-gray-800 text-white px-4 py-2 rounded">Signup</Link>
      </div>
    </div>
  )
}