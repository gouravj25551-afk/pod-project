import { useState } from 'react'
import RouteCard from '../components/RouteCard'
import CostTimeComparison from '../components/CostTimeComparison'

export default function RouteSearch() {
  const [searchPerformed, setSearchPerformed] = useState(false)

  const mockResults = [
    {
      id: 1,
      description: 'Express Metro + Direct Walk',
      duration: 38,
      cost: 40,
      reliabilityScore: 95,
      stressScore: 2.1,
      leastWalking: false,
      fewestTransfers: true,
      ecoFriendly: true,
      carpoolAvailable: false,
      eta: '08:38',
      nextDeparture: '08:00',
      stops: [{ mode: 'metro' }]
    },
    {
      id: 2,
      description: 'Ola Ride-Share (Available)',
      duration: 32,
      cost: 150,
      reliabilityScore: 90,
      stressScore: 3.0,
      leastWalking: true,
      fewestTransfers: true,
      ecoFriendly: false,
      carpoolAvailable: true,
      eta: '08:32',
      nextDeparture: 'Immediate',
      stops: [{ mode: 'cab' }]
    },
    {
      id: 3,
      description: 'Public Bus + Metro Combo',
      duration: 52,
      cost: 50,
      reliabilityScore: 78,
      stressScore: 3.8,
      leastWalking: false,
      fewestTransfers: false,
      ecoFriendly: true,
      carpoolAvailable: false,
      eta: '08:52',
      nextDeparture: '08:05',
      stops: [{ mode: 'bus' }, { mode: 'metro' }]
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">🔍 Route Search</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="From location"
            className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-600"
          />
          <input
            type="text"
            placeholder="To location"
            className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-600"
          />
          <input
            type="time"
            className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-600"
          />
          <button
            onClick={() => setSearchPerformed(true)}
            className="bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
          >
            Search Routes
          </button>
        </div>
      </div>

      {searchPerformed && (
        <>
          <CostTimeComparison routes={mockResults} />
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Results</h2>
            <div className="space-y-4">
              {mockResults.map((route) => (
                <RouteCard key={route.id} route={route} onSelect={() => {}} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
