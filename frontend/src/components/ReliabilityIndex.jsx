import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function ReliabilityIndex({ routeId, data }) {
  if (!data) return <div className="text-gray-500">Loading reliability data...</div>

  const delayData = [
    { hour: '7 AM', avgDelay: 2, reliability: 98 },
    { hour: '8 AM', avgDelay: 8, reliability: 85 },
    { hour: '9 AM', avgDelay: 15, reliability: 72 },
    { hour: '10 AM', avgDelay: 5, reliability: 95 },
    { hour: '5 PM', avgDelay: 12, reliability: 80 },
    { hour: '6 PM', avgDelay: 18, reliability: 65 },
    { hour: '7 PM', avgDelay: 10, reliability: 88 },
  ]

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-800">🎯 Travel Reliability Index</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
          <p className="text-xs text-gray-600">Overall Reliability</p>
          <p className="text-2xl font-bold text-green-600">{data.overallReliability || 87}%</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
          <p className="text-xs text-gray-600">On-Time Trips</p>
          <p className="text-2xl font-bold text-blue-600">{data.onTimePercentage || 82}%</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-600">
          <p className="text-xs text-gray-600">Avg Delay</p>
          <p className="text-2xl font-bold text-orange-600">{data.avgDelay || 8} min</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600">
          <p className="text-xs text-gray-600">Max Delay</p>
          <p className="text-2xl font-bold text-purple-600">{data.maxDelay || 28} min</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Reliability by Time of Day */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">Reliability by Time of Day</h4>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={delayData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis yAxisId="left" label={{ value: 'Reliability %', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'Avg Delay (min)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="reliability" stroke="#10b981" name="Reliability %" />
              <Line yAxisId="right" type="monotone" dataKey="avgDelay" stroke="#f59e0b" name="Avg Delay (min)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Delay Pattern */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">Average Delay by Time</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={delayData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis label={{ value: 'Delay (minutes)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Bar dataKey="avgDelay" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
        <p className="font-semibold text-gray-800 mb-2">💡 Reliability Insights</p>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>✓ Most reliable during off-peak hours (10 AM, 4 PM)</li>
          <li>⚠️ Peak hour delays: 8-15 min (7-9 AM, 5-6 PM)</li>
          <li>📊 Plan 15 min buffer for 9 AM departures</li>
        </ul>
      </div>
    </div>
  )
}
