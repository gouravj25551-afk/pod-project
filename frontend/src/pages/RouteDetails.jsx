import { MapPin, Clock, AlertTriangle, ArrowRight } from 'lucide-react'
import ReliabilityIndex from '../components/ReliabilityIndex'
import StressIndex from '../components/StressIndex'
import LastMileConnector from '../components/LastMileConnector'

export default function RouteDetails() {
  const route = {
    id: 1,
    source: 'Home - Sector 15, Gurgaon',
    destination: 'Office - Bangalore',
    duration: 45,
    cost: 40,
    reliabilityScore: 92,
    stressScore: 2.5,
    description: 'Metro (Blue Line) → Walk → Office',
    stops: [
      {
        order: 1,
        type: 'start',
        name: 'Home Station',
        location: 'Sector 15, Gurgaon',
        time: '08:00',
        mode: 'metro',
        platform: 'Platform 2'
      },
      {
        order: 2,
        type: 'transit',
        name: 'Metro Blue Line',
        duration: 35,
        distance: '12 km',
        stops: 8,
        frequency: 'Every 3 min',
        nextTrain: '08:02'
      },
      {
        order: 3,
        type: 'transfer',
        name: 'Station Exit',
        mode: 'walk',
        duration: 5,
        distance: '0.8 km'
      },
      {
        order: 4,
        type: 'end',
        name: 'Office Entrance',
        location: 'Bangalore',
        time: '08:45'
      }
    ]
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg shadow-lg mb-8">
        <h1 className="text-3xl font-bold mb-2">{route.description}</h1>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm opacity-90">Duration</p>
            <p className="text-2xl font-bold">{route.duration} min</p>
          </div>
          <div>
            <p className="text-sm opacity-90">Cost</p>
            <p className="text-2xl font-bold">₹{route.cost}</p>
          </div>
          <div>
            <p className="text-sm opacity-90">Reliability</p>
            <p className="text-2xl font-bold">{route.reliabilityScore}%</p>
          </div>
        </div>
      </div>

      {/* Route Steps */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">📍 Step-by-Step Route</h2>
        <div className="space-y-6">
          {route.stops.map((stop, idx) => (
            <div key={idx} className="relative">
              {idx < route.stops.length - 1 && (
                <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-blue-300"></div>
              )}
              
              <div className="flex gap-4">
                {/* Timeline Marker */}
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                    stop.type === 'start' ? 'bg-green-600' :
                    stop.type === 'end' ? 'bg-red-600' :
                    stop.type === 'transit' ? 'bg-blue-600' :
                    'bg-orange-600'
                  }`}>
                    {stop.type === 'start' ? 'S' : stop.type === 'end' ? 'E' : stop.order}
                  </div>
                </div>

                {/* Stop Details */}
                <div className="flex-1 bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{stop.name}</h3>
                      {stop.location && (
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin size={16} /> {stop.location}
                        </p>
                      )}
                    </div>
                    {stop.time && (
                      <span className="text-lg font-bold text-blue-600">{stop.time}</span>
                    )}
                  </div>

                  {stop.type === 'transit' && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                      <div>
                        <p className="text-xs text-gray-600">Distance</p>
                        <p className="font-semibold">{stop.distance}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Duration</p>
                        <p className="font-semibold">{stop.duration} min</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Stops</p>
                        <p className="font-semibold">{stop.stops}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Next Arrival</p>
                        <p className="font-semibold">{stop.nextTrain}</p>
                      </div>
                    </div>
                  )}

                  {stop.type === 'transfer' && (
                    <div className="text-sm text-gray-700 mt-2">
                      <p>🚶 Walk {stop.distance} ({stop.duration} min)</p>
                    </div>
                  )}

                  {stop.platform && (
                    <p className="text-sm text-gray-700 mt-2">📍 {stop.platform}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-Time Alerts */}
      <div className="bg-yellow-50 border-l-4 border-yellow-600 p-4 rounded-lg mb-8">
        <p className="font-semibold text-yellow-900 flex items-center gap-2">
          <AlertTriangle size={20} />
          Real-Time Alerts
        </p>
        <ul className="text-sm text-yellow-800 mt-2 space-y-1">
          <li>✓ Metro running on schedule</li>
          <li>✓ No delays reported on Blue Line</li>
          <li>⚠️ Light crowd expected at 08:15</li>
        </ul>
      </div>

      {/* Reliability & Stress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <StressIndex routeData={{
            trafficDensity: 3,
            crowdLevel: 5,
            transferCount: 2,
            waitingTime: 5
          }} />
        </div>
        <div>
          <ReliabilityIndex routeId={1} data={{
            overallReliability: 92,
            onTimePercentage: 88,
            avgDelay: 2,
            maxDelay: 8
          }} />
        </div>
      </div>

      {/* Last Mile */}
      <div className="mb-8">
        <LastMileConnector destination={route.destination} />
      </div>

      {/* Booking Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white p-6 rounded-lg shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Ready to book this route?</h3>
            <p className="text-green-100 mt-1">Fastest and most reliable option for your commute</p>
          </div>
          <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors">
            ✓ Book Route
          </button>
        </div>
      </div>
    </div>
  )
}
