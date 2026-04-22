import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Dashboard from './pages/Dashboard'
import RouteSearch from './pages/RouteSearch'
import RouteDetails from './pages/RouteDetails'
import Wallet from './pages/Wallet'
import LiveTracking from './pages/LiveTracking'
import UserProfile from './pages/UserProfile'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/search" element={<RouteSearch />} />
          <Route path="/route/:id" element={<RouteDetails />} />
          <Route path="/tracking" element={<LiveTracking />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
