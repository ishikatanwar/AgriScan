"use client"
import { useState } from "react"
import axios from "axios"
import { supabase } from "../../lib/supabaseClient"
import Navbar from "../../components/Navbar"
import ResultCard from "../../components/ResultCard"

export default function Scan() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleUpload = async () => {
    if (!file) return alert("Select image")

    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()

    const fileName = `${Date.now()}-${file.name}`

    await supabase.storage.from("leaf-images").upload(fileName, file)

    const { data } = supabase.storage
      .from("leaf-images")
      .getPublicUrl(fileName)

    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/scan`,
      {
        imageUrl: data.publicUrl,
        userId: user.id
      }
    )

    setResult(res.data)
    setLoading(false)
  }

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h1 className="text-xl font-bold">Scan Leaf 🌿</h1>

        <input
          type="file"
          onChange={(e)=>setFile(e.target.files[0])}
          className="mt-4"
        />

        <button
          onClick={handleUpload}
          className="bg-green-600 text-white px-4 py-2 mt-2"
        >
          Scan
        </button>

        {loading && <p>Processing...</p>}

        {result && <ResultCard result={result} />}
      </div>
    </div>
  )
}