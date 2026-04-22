import express from 'express'

const router = express.Router()

// Mock user database
const mockUsers = {
  '1': {
    id: '1',
    name: 'Gaurav Jain',
    email: 'gaurav@example.com',
    walletBalance: 5000,
    preferredMode: 'cost',
    savedLocations: [
      { name: 'Home', lat: 28.6139, lng: 77.2090 },
      { name: 'Office', lat: 28.5244, lng: 77.1855 }
    ]
  }
}

// Get user profile
router.get('/profile', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || '1'
    const user = mockUsers[userId]
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    res.json({ success: true, data: user })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update user profile
router.put('/profile', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || '1'
    const updates = req.body
    
    if (mockUsers[userId]) {
      mockUsers[userId] = { ...mockUsers[userId], ...updates }
      res.json({ success: true, data: mockUsers[userId] })
    } else {
      res.status(404).json({ error: 'User not found' })
    }
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update preferences
router.post('/preferences', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || '1'
    const { preferredMode } = req.body
    
    if (mockUsers[userId]) {
      mockUsers[userId].preferredMode = preferredMode
      res.json({ success: true, data: { preferredMode } })
    } else {
      res.status(404).json({ error: 'User not found' })
    }
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get user stats
router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalTrips: 156,
      kmTraveled: 2450,
      moneySaved: 3250,
      carbonOffset: 125,
      thisMonthSpent: 2340,
      averageTripCost: 85
    }
    res.json({ success: true, data: stats })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
