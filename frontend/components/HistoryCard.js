export default function HistoryCard({ item }) {
    return (
      <div className="border p-4 rounded shadow">
        <img src={item.image_url} className="w-32 mb-2"/>
        <p><b>Disease:</b> {item.disease_name}</p>
        <p><b>Confidence:</b> {(item.confidence * 100).toFixed(2)}%</p>
        <p><b>Pesticide:</b> {item.pesticide}</p>
      </div>
    )
  }