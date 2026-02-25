// services/roboflowService.js
import axios from "axios"

export const detectDisease = async (imageUrl) => {
  const res = await axios.post(
    `https://detect.roboflow.com/${process.env.ROBOFLOW_MODEL}?api_key=${process.env.ROBOFLOW_API_KEY}&image=${imageUrl}`
  )
  return res.data
}