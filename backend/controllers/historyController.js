// controllers/historyController.js
import supabase from "../config/supabaseClient.js"

export const getHistory = async (req, res) => {
  try {
    const { userId } = req.query

    const { data } = await supabase
      .from("scans")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}