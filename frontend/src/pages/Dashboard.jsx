import { useState } from 'react'
import { MapPin, Clock, Filter } from 'lucide-react'
import RouteCard from '../components/RouteCard'
import CostTimeComparison from '../components/CostTimeComparison'
import ReliabilityIndex from '../components/ReliabilityIndex'
import StressIndex from '../components/StressIndex'
import LastMileConnector from '../components/LastMileConnector'
import EnergyOptimizationMode from '../components/EnergyOptimizationMode'
import { useStore } from '../store'

export default function Dashboard() {
  const { user } = useStore()
  const [source, setSource] = useState('Home (Gurgaon)')
  const [destination, setDestination] = useState('Office (Bangalore)')
  const [departureTime, setDepartureTime] = useState('08:00')
  const [showFilters, setShowFilters] = useState(false)

  // Mock search results
  const mockRoutes = [
    {
      id: 1,
      description: 'Metro (Blue Line) → Walk → Office',
      duration: 45,
      cost: 40,
      reliabilityScore: 92,
      stressScore: 2.5,
      leastWalking: false,
      fewestTransfers: true,
      ecoFriendly: true,
      carpoolAvailable: false,
      eta: '08:45',
      nextDeparture: '08:02',
      stops: [{ mode: 'metro' }, { mode: 'walk' }]
    },
    {
      id: 2,
      description: 'Uber Pool → Direct to Office',
      duration: 35,
      cost: 180,
      reliabilityScore: 88,
      stressScore: 3.2,
      leastWalking: true,
      fewestTransfers: true,
      ecoFriendly: false,
      carpoolAvailable: true,
      eta: '08:35',
      nextDeparture: 'Now',
      stops: [{ mode: 'cab' }]
    },
    {
      id: 3,
      description: 'Bus → Auto → Office',
      duration: 55,
      cost: 65,
      reliabilityScore: 72,
      stressScore: 4.1,
      leastWalking: false,
      fewestTransfers: false,
      ecoFriendly: true,
      carpoolAvailable: false,
      eta: '08:55',
      nextDeparture: '08:05',
      stops: [{ mode: 'bus' }, { mode: 'auto' }]
    },
    {
      id: 4,
      description: 'Metro + E-Bike + Walk',
      duration: 50,
      cost: 35,
      reliabilityScore: 85,
      stressScore: 2.8,
      leastWalking: false,
      fewestTransfers: false,
      ecoFriendly: true,
      carpoolAvailable: false,
      eta: '08:50',
      nextDeparture: '08:08',
      stops: [{ mode: 'metro' }, { mode: 'ebike' }, { mode: 'walk' }]
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">📍 Smart Mobility Dashboard</h1>
        <p className="text-gray-600">Unified multi-modal transit planning for your commute</p>
      </div>

      {/* Search Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-lg shadow-lg mb-8 text-white">
        <h2 className="text-xl font-bold mb-4">Plan Your Journey</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">From</label>
            <div className="flex items-center bg-white text-gray-800 px-3 py-2 rounded-lg">
              <MapPin size={20} className="mr-2 text-blue-600" />
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="flex-1 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">To</label>
            <div className="flex items-center bg-white text-gray-800 px-3 py-2 rounded-lg">
              <MapPin size={20} className="mr-2 text-green-600" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="flex-1 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Departure Time</label>
            <div className="flex items-center bg-white text-gray-800 px-3 py-2 rounded-lg">
              <Clock size={20} className="mr-2 text-orange-600" />
              <input
                type="time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
                className="flex-1 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Actions</label>
            <button className="w-full bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              🔍 Search
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="mt-4 flex items-center gap-2 text-white hover:opacity-90 transition-opacity"
        >
          <Filter size={20} />
          <span>Advanced Filters</span>
        </button>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mb-8">
          <EnergyOptimizationMode />
        </div>
      )}

      {/* Cost vs Time Comparison */}
      <div className="mb-8">
        <CostTimeComparison routes={mockRoutes} />
      </div>

      {/* Route Results */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Available Routes</h2>
        <div className="space-y-4">
          {mockRoutes.map((route) => (
            <RouteCard key={route.id} route={route} onSelect={() => {}} />
          ))}
        </div>
      </div>

      {/* Reliability Index */}
      <div className="mb-8">
        <ReliabilityIndex routeId={1} data={{ overallReliability: 87 }} />
      </div>

      {/* Stress Index */}
      <div className="mb-8">
        <StressIndex routeData={{
          trafficDensity: 7,
          crowdLevel: 6,
          transferCount: 2,
          waitingTime: 12
        }} />
      </div>

      {/* Last Mile Connector */}
      <div className="mb-8">
        <LastMileConnector destination={destination} />
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-600">
          <p className="text-xs text-gray-600">Wallet Balance</p>
          <p className="text-2xl font-bold text-blue-600">₹{user.walletBalance}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-green-600">
          <p className="text-xs text-gray-600">Trips This Month</p>
          <p className="text-2xl font-bold text-green-600">24</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-orange-600">
          <p className="text-xs text-gray-600">Avg Stress Score</p>
          <p className="text-2xl font-bold text-orange-600">2.9/5</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-purple-600">
          <p className="text-xs text-gray-600">Time Saved</p>
          <p className="text-2xl font-bold text-purple-600">14h 20m</p>
        </div>
      </div>
    </div>
  )
}
