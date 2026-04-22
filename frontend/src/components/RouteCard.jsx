import { Clock, DollarSign, AlertCircle, Zap, Users, Leaf } from 'lucide-react'

export default function RouteCard({ route, onSelect }) {
  const getModeIcon = (mode) => {
    const icons = {
      metro: '🚇',
      bus: '🚌',
      auto: '🚗',
      cab: '🚕',
      walk: '🚶',
      ebike: '🚴'
    }
    return icons[mode] || '🚗'
  }

  const getReliabilityColor = (score) => {
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStressColor = (score) => {
    if (score <= 3) return 'text-green-600'
    if (score <= 3.5) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div 
      onClick={onSelect}
      className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500 hover:shadow-lg cursor-pointer transition-all"
    >
      <div className="grid grid-cols-2 gap-4">
        {/* Time & Cost */}
        <div className="flex items-center gap-2">
          <Clock size={24} className="text-blue-600" />
          <div>
            <p className="text-xs text-gray-500">Duration</p>
            <p className="font-bold text-lg">{route.duration} min</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DollarSign size={24} className="text-green-600" />
          <div>
            <p className="text-xs text-gray-500">Cost</p>
            <p className="font-bold text-lg">₹{route.cost}</p>
          </div>
        </div>

        {/* Route Details */}
        <div className="col-span-2">
          <p className="text-sm text-gray-600 mb-2">
            {route.stops?.map(stop => getModeIcon(stop.mode)).join(' → ')}
          </p>
          <p className="text-sm text-gray-700">{route.description}</p>
        </div>

        {/* Reliability & Stress Indices */}
        <div className="flex items-center gap-2">
          <AlertCircle size={18} className={getReliabilityColor(route.reliabilityScore)} />
          <div>
            <p className="text-xs text-gray-500">Reliability</p>
            <p className={`font-bold ${getReliabilityColor(route.reliabilityScore)}`}>
              {route.reliabilityScore}%
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Zap size={18} className={getStressColor(route.stressScore)} />
          <div>
            <p className="text-xs text-gray-500">Stress Level</p>
            <p className={`font-bold ${getStressColor(route.stressScore)}`}>
              {route.stressScore.toFixed(1)}/5
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="col-span-2 flex gap-2 flex-wrap">
          {route.leastWalking && (
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
              💪 Low Walking
            </span>
          )}
          {route.fewestTransfers && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
              ✓ Few Transfers
            </span>
          )}
          {route.ecoFriendly && (
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded flex items-center gap-1">
              <Leaf size={12} /> Eco-Friendly
            </span>
          )}
          {route.carpoolAvailable && (
            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded flex items-center gap-1">
              <Users size={12} /> Carpool
            </span>
          )}
        </div>

        {/* ETA */}
        <div className="col-span-2 text-xs text-gray-500 pt-2 border-t">
          <p>ETA: {route.eta} | Next departure: {route.nextDeparture}</p>
        </div>
      </div>
    </div>
  )
}
