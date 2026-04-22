import { MapPin, Navigation2, AlertTriangle } from 'lucide-react'

export default function LastMileConnector({ destination, options }) {
  const mockOptions = options || [
    {
      id: 1,
      mode: 'Auto-rickshaw',
      distance: 1.2,
      duration: 8,
      cost: 45,
      availability: 'Available',
      waitTime: 2,
      icon: '🚗'
    },
    {
      id: 2,
      mode: 'Cab (Uber)',
      distance: 1.2,
      duration: 6,
      cost: 95,
      availability: 'Available',
      waitTime: 4,
      icon: '🚕'
    },
    {
      id: 3,
      mode: 'E-Bike',
      distance: 1.2,
      duration: 10,
      cost: 20,
      availability: 'Available',
      waitTime: 0,
      icon: '🚴'
    },
    {
      id: 4,
      mode: 'Walk',
      distance: 1.2,
      duration: 15,
      cost: 0,
      availability: 'Always',
      waitTime: 0,
      icon: '🚶'
    }
  ]

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-2 text-gray-800 flex items-center gap-2">
        <MapPin size={24} className="text-blue-600" />
        Last-Mile Connectivity Options
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        From nearest transit stop to {destination || 'destination'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockOptions.map((option) => (
          <div
            key={option.id}
            className="border border-gray-200 p-4 rounded-lg hover:shadow-lg transition-all cursor-pointer hover:border-blue-500"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{option.icon}</span>
                <div>
                  <p className="font-bold text-gray-800">{option.mode}</p>
                  <p className="text-xs text-gray-500">
                    {option.availability === 'Always' ? '✓ Always available' : `⏱️ ${option.waitTime} min wait`}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-green-600">₹{option.cost}</p>
                <p className="text-xs text-gray-500">{option.distance} km</p>
              </div>
            </div>

            <div className="flex gap-4 text-sm mb-3">
              <div className="flex items-center gap-1">
                <span className="text-gray-600">⏱️</span>
                <span className="font-semibold">{option.duration} min</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-gray-600">📍</span>
                <span className="font-semibold">{option.distance} km</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Select
            </button>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="mt-6 p-4 bg-green-50 rounded-lg border-l-4 border-green-600">
        <p className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <Navigation2 size={20} />
          Smart Recommendations
        </p>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>💰 E-Bike offers best value (₹20, 10 min)</li>
          <li>⚡ Cab is fastest but costliest (₹95, 6 min)</li>
          <li>🚗 Auto-rickshaw balances cost & time (₹45, 8 min)</li>
          <li>🏃 Walking can save ₹45 if you have 15 min</li>
        </ul>
      </div>
    </div>
  )
}
