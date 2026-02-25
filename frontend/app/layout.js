import "./globals.css"
import Chatbot from "../components/Chatbot"
<body>
  {children}
  <Chatbot />
</body>
export const metadata = {
  title: "AgriScan",
  description: "AI Crop Disease Detection",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  )
}