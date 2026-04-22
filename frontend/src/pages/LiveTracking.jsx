import { MapPin, Navigation, AlertCircle, Radio } from 'lucide-react'

export default function LiveTracking() {
  const activeTrip = {
    id: 'TRIP_001',
    route: 'Metro Blue Line + Walk',
    source: 'Home - Sector 15',
    destination: 'Office - Bangalore',
    status: 'in_transit',
    startTime: '08:00',
    estimatedArrival: '08:45',
    currentLocation: 'Metro - Near Rajiv Chowk',
    progress: 65,
    estimatedDelay: 0,
    nextStop: 'Central Secretariat'
  }

  const vehicles = [
    {
      id: 'METRO_BL_001',
      type: 'Metro',
      line: 'Blue Line',
      currentStation: 'Rajiv Chowk',
      nextStation: 'Central Secretariat',
      arrivalTime: '08:25',
      delay: 'On Time',
      crowdLevel: 'Moderate (65%)',
      temperature: '22°C'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">📍 Live Tracking</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Main Tracking View */}
        <div className="lg:col-span-2">
          {/* Map Placeholder */}
          <div className="bg-gray-200 rounded-lg shadow-md p-8 mb-6 flex items-center justify-center h-96">
            <div className="text-center">
              <MapPin size={64} className="text-blue-600 mx-auto mb-4" />
              <p className="text-gray-700 font-semibold">Interactive Map View</p>
              <p className="text-gray-500 text-sm">Real-time vehicle tracking visualization</p>
            </div>
          </div>

          {/* Trip Progress */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Journey Progress</h2>
              <span className={`px-3 py-1 rounded-full font-semibold text-white ${
                activeTrip.status === 'in_transit' ? 'bg-blue-600' : 'bg-green-600'
              }`}>
                {activeTrip.status === 'in_transit' ? '🚇 In Transit' : '✓ Completed'}
              </span>
            </div>

            {/* Route Summary */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
              <div className="flex items-center gap-4 mb-3">
                <div className="text-center">
                  <p className="text-xs text-gray-600">From</p>
                  <p className="font-bold text-gray-900">{activeTrip.source}</p>
                </div>
                <Navigation size={24} className="text-blue-600" />
                <div className="text-center">
                  <p className="text-xs text-gray-600">To</p>
                  <p className="font-bold text-gray-900">{activeTrip.destination}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700">Route: {activeTrip.route}</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-800">Current Progress</span>
                <span className="text-lg font-bold text-blue-600">{activeTrip.progress}%</span>
              </div>
              <div className="w-full bg-gray-300 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full transition-all"
                  style={{ width: `${activeTrip.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Time Information */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Started</p>
                <p className="font-bold text-gray-900">{activeTrip.startTime}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">ETA</p>
                <p className="font-bold text-gray-900">{activeTrip.estimatedArrival}</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-600">
                <p className="text-xs text-gray-600">Delay Status</p>
                <p className="font-bold text-green-600">✓ On Time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Live Vehicles & Alerts */}
        <div className="space-y-6">
          {/* Current Location */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Radio className="text-red-600 animate-pulse" size={20} />
              Current Location
            </h3>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <p className="text-sm text-gray-600">📍 {activeTrip.currentLocation}</p>
              <p className="text-xs text-gray-500 mt-1">Updated 3 seconds ago</p>
            </div>
          </div>

          {/* Active Vehicles */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4">🚇 Active Vehicles</h3>
            <div className="space-y-4">
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-600">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-gray-900">{vehicle.line}</p>
                    <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded">
                      {vehicle.delay}
                    </span>
                  </div>
                  <div className="text-sm space-y-1 text-gray-700">
                    <p>At: {vehicle.currentStation}</p>
                    <p>Next: {vehicle.nextStation} ({vehicle.arrivalTime})</p>
                    <p>Crowd: {vehicle.crowdLevel}</p>
                    <p>Temp: {vehicle.temperature}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts & Notifications */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertCircle size={20} className="text-yellow-600" />
              Alerts
            </h3>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-600">
                <p className="font-semibold text-green-900">✓ On Schedule</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                <p className="text-blue-900">🔔 Next stop in 5 minutes</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-orange-600">
                <p className="text-orange-900">⚠️ Moderate crowd at next station</p>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <button className="w-full bg-red-600 text-white px-4 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">
            📞 Emergency SOS
          </button>
        </div>
      </div>

      {/* Upcoming Stops */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Upcoming Stops</h2>
        <div className="space-y-3">
          {[
            { station: 'Central Secretariat', time: '08:25', distance: '2 stops away', status: 'next' },
            { station: 'Kasturba Nagar', time: '08:28', distance: '3 stops away', status: 'upcoming' },
            { station: 'Rajendra Place', time: '08:31', distance: '4 stops away', status: 'upcoming' },
            { station: 'Exit Point', time: '08:35', distance: '5 stops away', status: 'upcoming' }
          ].map((stop, idx) => (
            <div key={idx} className={`p-3 rounded-lg border-l-4 ${
              stop.status === 'next' ? 'bg-green-50 border-green-600' : 'bg-gray-50 border-gray-300'
            }`}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-gray-900">{stop.station}</p>
                  <p className="text-xs text-gray-600">{stop.distance}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">{stop.time}</p>
                  {stop.status === 'next' && <p className="text-xs text-green-600">📍 Next Stop</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
