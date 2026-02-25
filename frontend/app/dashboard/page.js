"use client"
import { useEffect, useState } from "react"
import axios from "axios"
import { supabase } from "../../lib/supabaseClient"
import Navbar from "../../components/Navbar"
import HistoryCard from "../../components/HistoryCard"

export default function Dashboard() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser()

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/history?userId=${user.id}`
      )

      setHistory(res.data)
    }

    fetchData()
  }, [])

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <div className="grid grid-cols-2 gap-4 mt-6">
          {history.map(item => (
            <HistoryCard key={item.id} item={item}/>
          ))}
        </div>
      </div>
    </div>
  )
}