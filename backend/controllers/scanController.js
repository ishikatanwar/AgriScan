// controllers/scanController.js
import supabase from "../config/supabaseClient.js"
import { detectDisease } from "../services/roboflowService.js"
import { getPesticide } from "../services/pesticideService.js"

export const scanImage = async (req, res) => {
  try {
    const { imageUrl, userId } = req.body

    const result = await detectDisease(imageUrl)
    const prediction = result.predictions?.[0]

    if (!prediction) {
      return res.json({ message: "No disease detected" })
    }

    const disease = prediction.class
    const confidence = prediction.confidence

    let pesticideData = null

    if (confidence >= 0.6) {
      pesticideData = getPesticide(disease)
    }

    await supabase.from("scans").insert([
      {
        user_id: userId,
        image_url: imageUrl,
        disease_name: disease,
        confidence,
        pesticide: pesticideData?.pesticide || null
      }
    ])

    res.json({
      disease,
      confidence,
      pesticide: pesticideData,
      warning: confidence < 0.6 ? "Low confidence" : null
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}