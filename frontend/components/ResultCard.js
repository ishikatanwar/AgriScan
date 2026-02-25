export default function ResultCard({ result }) {
    return (
      <div className="border p-4 mt-4 rounded shadow bg-white">
        <h2 className="text-lg font-bold">Result</h2>
  
        <p>Disease: {result.disease}</p>
        <p>Confidence: {(result.confidence * 100).toFixed(2)}%</p>
  
        {result.pesticide && (
          <p>Pesticide: {result.pesticide.pesticide}</p>
        )}
  
        {result.warning && (
          <p className="text-red-500">{result.warning}</p>
        )}
      </div>
    )
  }