import { useState } from 'react'
import { X } from 'lucide-react'

export default function CostTimeComparison({ routes }) {
  const [selectedComparison, setSelectedComparison] = useState(null)

  if (!routes || routes.length === 0) return null

  const fastest = routes.reduce((min, r) => r.duration < min.duration ? r : min)
  const cheapest = routes.reduce((min, r) => r.cost < min.cost ? r : min)

  const timeDelta = fastest.cost - cheapest.cost
  const costDelta = fastest.duration - cheapest.duration

  return (
    <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg border-2 border-blue-200">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Cost vs Time Comparison</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Fastest Route */}
        <div className="bg-white p-4 rounded-lg border-l-4 border-blue-600">
          <p className="text-sm text-gray-600">⚡ Fastest Route</p>
          <p className="text-2xl font-bold text-blue-600">{fastest.duration} min</p>
          <p className="text-sm text-gray-700 mt-2">{fastest.description}</p>
          <p className="text-lg font-semibold text-green-600 mt-2">₹{fastest.cost}</p>
          {cheapest !== fastest && (
            <div className="mt-2 p-2 bg-red-50 rounded">
              <p className="text-xs text-red-700">
                ⚠️ +₹{timeDelta} more expensive than cheapest
              </p>
            </div>
          )}
        </div>

        {/* Cheapest Route */}
        <div className="bg-white p-4 rounded-lg border-l-4 border-green-600">
          <p className="text-sm text-gray-600">💰 Cheapest Route</p>
          <p className="text-2xl font-bold text-green-600">₹{cheapest.cost}</p>
          <p className="text-sm text-gray-700 mt-2">{cheapest.description}</p>
          <p className="text-lg font-semibold text-blue-600 mt-2">{cheapest.duration} min</p>
          {fastest !== cheapest && (
            <div className="mt-2 p-2 bg-orange-50 rounded">
              <p className="text-xs text-orange-700">
                ⏱️ +{costDelta} min slower than fastest
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Trade-off Summary */}
      {fastest !== cheapest && (
        <div className="bg-white p-4 rounded-lg border-l-4 border-purple-600">
          <p className="font-semibold text-gray-800 mb-2">📊 Trade-off Analysis</p>
          <div className="text-sm text-gray-700">
            <p className="mb-2">
              <span className="font-bold">Save {costDelta} minutes</span> by spending{' '}
              <span className="font-bold">₹{timeDelta} more</span>
            </p>
            <p className="text-xs text-gray-600">
              That's ₹{(timeDelta / costDelta).toFixed(2)} per minute saved
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
