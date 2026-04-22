import { Zap, Clock, Users, BookOpen } from 'lucide-react'

export default function EnergyOptimizationMode() {
  const filterOptions = [
    {
      id: 'least-walking',
      name: 'Least Walking',
      description: 'Minimize physical movement between stops',
      icon: <Zap className="text-yellow-600" />,
      impact: 'Good for physically tired commuters'
    },
    {
      id: 'fewest-transfers',
      name: 'Fewest Transfers',
      description: 'Reduce number of mode changes',
      icon: <Clock className="text-blue-600" />,
      impact: 'Reduces decision fatigue'
    },
    {
      id: 'least-crowded',
      name: 'Least Crowded',
      description: 'Prefer less congested routes',
      icon: <Users className="text-purple-600" />,
      impact: 'More comfortable travel experience'
    },
    {
      id: 'eco-friendly',
      name: 'Eco-Friendly',
      description: 'Maximize public & green transport',
      icon: <BookOpen className="text-green-600" />,
      impact: 'Environmentally conscious'
    }
  ]

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-800">⚡ Energy Optimization Mode</h3>

      <p className="text-sm text-gray-600 mb-4">
        Filter and prioritize routes based on your energy and comfort preferences
      </p>

      <div className="space-y-3">
        {filterOptions.map((option) => (
          <label
            key={option.id}
            className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer transition-all hover:bg-blue-50"
          >
            <input type="checkbox" className="w-5 h-5 mr-3" />
            <div className="flex items-start gap-3 flex-1">
              <div className="mt-1">{option.icon}</div>
              <div>
                <p className="font-semibold text-gray-800">{option.name}</p>
                <p className="text-sm text-gray-600">{option.description}</p>
                <p className="text-xs text-blue-600 mt-1">💡 {option.impact}</p>
              </div>
            </div>
          </label>
        ))}
      </div>

      {/* Quick Presets */}
      <div className="mt-6">
        <h4 className="font-semibold text-gray-800 mb-3">⚙️ Quick Presets</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button className="bg-gradient-to-r from-yellow-100 to-orange-100 p-3 rounded-lg border-2 border-yellow-500 hover:shadow-md transition-all">
            <p className="font-bold text-gray-800">Exhausted 😴</p>
            <p className="text-xs text-gray-600">Least walking + Fewest transfers</p>
          </button>
          <button className="bg-gradient-to-r from-blue-100 to-indigo-100 p-3 rounded-lg border-2 border-blue-500 hover:shadow-md transition-all">
            <p className="font-bold text-gray-800">Eco-Conscious ♻️</p>
            <p className="text-xs text-gray-600">Eco-friendly + Green transport</p>
          </button>
          <button className="bg-gradient-to-r from-purple-100 to-pink-100 p-3 rounded-lg border-2 border-purple-500 hover:shadow-md transition-all">
            <p className="font-bold text-gray-800">Energetic 💪</p>
            <p className="text-xs text-gray-600">No filters - all options</p>
          </button>
          <button className="bg-gradient-to-r from-green-100 to-emerald-100 p-3 rounded-lg border-2 border-green-500 hover:shadow-md transition-all">
            <p className="font-bold text-gray-800">Comfort First 🛋️</p>
            <p className="text-xs text-gray-600">Least crowded + Direct routes</p>
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
        <p className="text-sm font-semibold text-gray-800 mb-2">Active Filters</p>
        <div className="flex flex-wrap gap-2">
          <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
            ✓ Least Walking
          </span>
          <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
            ✓ Fewest Transfers
          </span>
        </div>
      </div>
    </div>
  )
}
