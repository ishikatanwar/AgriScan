// controllers/chatController.js
export const chatBot = async (req, res) => {
    try {
      const { message } = req.body
  
      let reply = "I am your farming assistant 🌿"
  
      if (message.includes("disease")) {
        reply = "Upload a leaf image to detect disease."
      } else if (message.includes("pesticide")) {
        reply = "Follow pesticide guidance from scan."
      } else if (message.includes("weather")) {
        reply = "Check weather before spraying."
      }
  
      res.json({ reply })
  
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }