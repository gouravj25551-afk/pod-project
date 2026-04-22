import { User, MapPin, Settings, BookOpen, Users, LogOut } from 'lucide-react'
import { useStore } from '../store'

export default function UserProfile() {
  const { user, updateUserPreference } = useStore()

  const preferences = [
    {
      id: 'cost',
      label: 'Cost-Efficient',
      description: 'Prioritize cheapest routes',
      icon: '💰',
      selected: user.preferredMode === 'cost'
    },
    {
      id: 'speed',
      label: 'Speed',
      description: 'Prioritize fastest routes',
      icon: '⚡',
      selected: user.preferredMode === 'speed'
    },
    {
      id: 'comfort',
      label: 'Comfort',
      description: 'Prioritize comfortable routes',
      icon: '🛋️',
      selected: user.preferredMode === 'comfort'
    }
  ]

  const stats = [
    { label: 'Total Trips', value: '156', icon: '🚗' },
    { label: 'KM Traveled', value: '2,450', icon: '📍' },
    { label: 'Money Saved', value: '₹3,250', icon: '💰' },
    { label: 'Carbon Offset', value: '125 kg', icon: '🌱' }
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">👤 User Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Profile Card */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-8 rounded-lg shadow-lg">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
              <User size={48} className="text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-blue-100 text-sm">{user.email}</p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="bg-blue-700 bg-opacity-50 p-3 rounded-lg">
              <p className="text-xs opacity-90">Member Since</p>
              <p className="font-bold">January 2024</p>
            </div>
            <div className="bg-blue-700 bg-opacity-50 p-3 rounded-lg">
              <p className="text-xs opacity-90">Account Status</p>
              <p className="font-bold">✓ Verified</p>
            </div>
          </div>

          <button className="w-full bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
            <Settings size={20} />
            Edit Profile
          </button>
        </div>

        {/* Stats */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4">📊 Your Stats</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg text-center">
                  <p className="text-2xl mb-1">{stat.icon}</p>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                  <p className="text-lg font-bold text-blue-600">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4">🏆 Achievements</h3>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {['🎯 First Trip', '💯 50 Trips', '⭐ 100 Trips', '🌱 Eco Warrior', '🚀 Speed Demon', '💚 Green Travel', '👥 Carpool Pro', '🎁 Referral Star'].map((badge) => (
                <div key={badge} className="bg-yellow-50 p-3 rounded-lg text-center border-2 border-yellow-300">
                  <p className="text-sm font-semibold text-gray-800">{badge}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">⚙️ Travel Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {preferences.map((pref) => (
            <button
              key={pref.id}
              onClick={() => updateUserPreference(pref.id)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                pref.selected
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400'
              }`}
            >
              <p className="text-2xl mb-2">{pref.icon}</p>
              <p className="font-bold text-gray-900">{pref.label}</p>
              <p className="text-xs text-gray-600">{pref.description}</p>
            </button>
          ))}
        </div>

        {/* Additional Preferences */}
        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5" />
            <span className="text-gray-700 font-semibold">Receive push notifications for deals</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5" />
            <span className="text-gray-700 font-semibold">Share commute data for traffic insights</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" className="w-5 h-5" />
            <span className="text-gray-700 font-semibold">Participate in carpooling program</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5" />
            <span className="text-gray-700 font-semibold">Enable auto top-up for wallet</span>
          </label>
        </div>
      </div>

      {/* Saved Locations */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <MapPin size={24} />
          Saved Locations
        </h3>
        <div className="space-y-3 mb-4">
          {user.savedLocations.map((location) => (
            <div key={location.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-bold text-gray-900">{location.name}</p>
                <p className="text-xs text-gray-600">{location.lat}, {location.lng}</p>
              </div>
              <button className="text-red-600 hover:text-red-800 font-semibold">Remove</button>
            </div>
          ))}
        </div>
        <button className="w-full text-blue-600 font-semibold py-2 border-2 border-dashed border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
          + Add New Location
        </button>
      </div>

      {/* Safety & Privacy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-bold text-gray-900 mb-4">🔒 Safety & Privacy</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              Change Password
            </button>
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              Two-Factor Authentication
            </button>
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              View Privacy Policy
            </button>
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              Download My Data
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users size={24} />
            Community
          </h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              My Carpool Groups (3)
            </button>
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              Referral Friends (7)
            </button>
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              Support & Help
            </button>
            <button className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              Report an Issue
            </button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 p-6 rounded-lg shadow-md border-l-4 border-red-600 mb-8">
        <h3 className="text-lg font-bold text-red-900 mb-4">⚠️ Danger Zone</h3>
        <div className="space-y-3">
          <p className="text-sm text-red-800">
            These actions cannot be undone. Please proceed with caution.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button className="px-4 py-2 border-2 border-orange-600 text-orange-600 rounded-lg hover:bg-orange-50 font-semibold transition-colors">
              Deactivate Account
            </button>
            <button className="px-4 py-2 border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-50 font-semibold transition-colors flex items-center justify-center gap-2">
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
