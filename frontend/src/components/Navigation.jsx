import { Link } from 'react-router-dom'
import { MapPin, Wallet, User, Home, Route, Map } from 'lucide-react'

export default function Navigation() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
          <MapPin size={28} />
          <span>SmartMobility</span>
        </Link>
        
        <div className="hidden md:flex gap-6">
          <Link to="/" className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
            <Home size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/search" className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
            <Route size={20} />
            <span>Search Routes</span>
          </Link>
          <Link to="/tracking" className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
            <Map size={20} />
            <span>Live Tracking</span>
          </Link>
          <Link to="/wallet" className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
            <Wallet size={20} />
            <span>Wallet</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
            <User size={20} />
            <span>Profile</span>
          </Link>
        </div>

        <div className="md:hidden flex gap-4">
          <Link to="/wallet" className="text-gray-700">
            <Wallet size={24} />
          </Link>
          <Link to="/profile" className="text-gray-700">
            <User size={24} />
          </Link>
        </div>
      </div>
    </nav>
  )
}
