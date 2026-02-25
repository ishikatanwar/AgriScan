"use client"
import { useState } from "react"

export default function UploadForm({ onUpload }) {
  const [file, setFile] = useState(null)

  return (
    <div className="mt-4">
      <input type="file" onChange={(e)=>setFile(e.target.files[0])} />
      <button
        onClick={()=>onUpload(file)}
        className="bg-green-600 text-white px-4 py-2 ml-2"
      >
        Upload
      </button>
    </div>
  )
}