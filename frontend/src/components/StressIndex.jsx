import { AlertCircle, Heart, Users, BarChart3 } from 'lucide-react'

export default function StressIndex({ routeData }) {
  const stressFactors = [
    { factor: 'Traffic Density', score: routeData?.trafficDensity || 7, max: 10, icon: '🚗' },
    { factor: 'Crowd Level', score: routeData?.crowdLevel || 6, max: 10, icon: '👥' },
    { factor: 'Transfer Count', score: routeData?.transferCount || 2, max: 5, icon: '🔄' },
    { factor: 'Waiting Time', score: routeData?.waitingTime || 12, max: 30, icon: '⏳' },
  ]

  const overallStressScore = (
    (stressFactors.reduce((sum, f) => sum + (f.score / f.max), 0) / stressFactors.length) * 5
  ).toFixed(1)

  const getStressColor = (score) => {
    if (score <= 2) return 'bg-green-500'
    if (score <= 3) return 'bg-yellow-500'
    if (score <= 4) return 'bg-orange-500'
    return 'bg-red-500'
  }

  const getStressLevel = (score) => {
    if (score <= 2) return 'Very Calm'
    if (score <= 3) return 'Calm'
    if (score <= 4) return 'Moderate'
    return 'Stressful'
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
        <Heart size={24} className="text-red-500" />
        Stress Index Indicator
      </h3>

      {/* Overall Stress Score */}
      <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border-l-4 border-red-600">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Overall Stress Level</p>
            <p className="text-3xl font-bold text-red-600">{overallStressScore}/5</p>
            <p className="text-lg text-gray-700 font-semibold mt-1">{getStressLevel(overallStressScore)}</p>
          </div>
          <div className={`w-24 h-24 rounded-full ${getStressColor(overallStressScore)} opacity-20`}></div>
        </div>
      </div>

      {/* Stress Factors Breakdown */}
      <div className="space-y-4 mb-6">
        <h4 className="font-semibold text-gray-800">Stress Factors</h4>
        {stressFactors.map((factor, idx) => (
          <div key={idx} className="bg-gray-50 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-700">
                <span className="mr-2">{factor.icon}</span>
                {factor.factor}
              </span>
              <span className="text-sm font-bold text-gray-600">{factor.score}/{factor.max}</span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  factor.score / factor.max <= 0.3 ? 'bg-green-500' :
                  factor.score / factor.max <= 0.6 ? 'bg-yellow-500' :
                  factor.score / factor.max <= 0.8 ? 'bg-orange-500' :
                  'bg-red-500'
                }`}
                style={{ width: `${(factor.score / factor.max) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
        <p className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <AlertCircle size={20} />
          Personalized Recommendations
        </p>
        <ul className="text-sm text-gray-700 space-y-2">
          {overallStressScore > 3.5 && (
            <>
              <li>⚡ Try the "Least Walking" option to reduce physical fatigue</li>
              <li>🎧 Use "Commute Productivity Mode" to make the time productive</li>
              <li>👥 Check if carpool options available to share the journey</li>
            </>
          )}
          {overallStressScore <= 3.5 && (
            <>
              <li>✅ This route is relatively calm and stress-free</li>
              <li>📚 Use commute time for audiobooks or learning</li>
              <li>💪 Good balance between time and comfort</li>
            </>
          )}
        </ul>
      </div>

      {/* Energy Impact */}
      <div className="mt-4 p-4 bg-orange-50 rounded-lg border-l-4 border-orange-600">
        <p className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <Users size={20} />
          Energy Impact
        </p>
        <p className="text-sm text-gray-700">
          Based on stress factors, you'll likely arrive at work with{' '}
          <span className="font-bold">
            {overallStressScore <= 2.5 ? '✓ High Energy' :
             overallStressScore <= 3.5 ? '⚠️ Moderate Energy' :
             '❌ Low Energy'}
          </span>
        </p>
      </div>
    </div>
  )
}
