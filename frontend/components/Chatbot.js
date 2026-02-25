// components/Chatbot.js
"use client"
import { useState } from "react"
import axios from "axios"

export default function Chatbot() {
  const [msg, setMsg] = useState("")
  const [reply, setReply] = useState("")

  const sendMsg = async () => {
    const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
      message: msg
    })
    setReply(res.data.reply)
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 border">
      <input value={msg} onChange={e=>setMsg(e.target.value)} className="border p-1"/>
      <button onClick={sendMsg}>Send</button>
      <p>{reply}</p>
    </div>
  )
}