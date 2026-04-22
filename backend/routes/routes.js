import express from 'express'
import axios from 'axios'

const router = express.Router()

// Mock database for routes
const mockRoutes = [
  {
    id: 1,
    source: 'Home - Sector 15, Gurgaon',
    destination: 'Office - Bangalore',
    duration: 45,
    cost: 40,
    reliabilityScore: 92,
    stressScore: 2.5,
    description: 'Metro (Blue Line) → Walk → Office',
    stops: ['Metro', 'Walk'],
    eta: '08:45',
    nextDeparture: '08:02'
  },
  {
    id: 2,
    source: 'Home - Sector 15, Gurgaon',
    destination: 'Office - Bangalore',
    duration: 35,
    cost: 180,
    reliabilityScore: 88,
    stressScore: 3.2,
    description: 'Uber Pool → Direct to Office',
    stops: ['Cab'],
    eta: '08:35',
    nextDeparture: 'Now'
  }
]

// Search routes
router.get('/search', (req, res) => {
  try {
    const { source, destination, departureTime } = req.query
    
    // Filter routes based on search criteria
    const results = mockRoutes.filter(route => 
      route.source.includes(source || '') || source === undefined
    )
    
    res.json({
      success: true,
      query: { source, destination, departureTime },
      results: results,
      count: results.length
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get route details
router.get('/:id', (req, res) => {
  try {
    const route = mockRoutes.find(r => r.id === parseInt(req.params.id))
    if (!route) {
      return res.status(404).json({ error: 'Route not found' })
    }
    res.json({ success: true, data: route })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get reliability index for a route
router.get('/:id/reliability', (req, res) => {
  try {
    const reliabilityData = {
      routeId: req.params.id,
      overallReliability: 87,
      onTimePercentage: 82,
      avgDelay: 8,
      maxDelay: 28,
      delayPatterns: {
        '7am': 2,
        '8am': 8,
        '9am': 15,
        '10am': 5
      },
      historicalData: [
        { date: '2026-04-21', onTime: true, delay: 0 },
        { date: '2026-04-20', onTime: true, delay: 0 },
        { date: '2026-04-19', onTime: false, delay: 5 }
      ]
    }
    res.json({ success: true, data: reliabilityData })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get stress index for a route
router.get('/:id/stress', (req, res) => {
  try {
    const stressData = {
      routeId: req.params.id,
      overallScore: 2.5,
      trafficDensity: 7,
      crowdLevel: 6,
      transferCount: 2,
      waitingTime: 12,
      factors: {
        trafficImpact: 0.4,
        crowdImpact: 0.3,
        transferImpact: 0.2,
        waitImpact: 0.1
      },
      recommendations: [
        'Low walking required',
        'Moderate crowd levels',
        'Few transfers needed'
      ]
    }
    res.json({ success: true, data: stressData })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Multi-modal aggregation
router.get('/aggregate/multimodal', (req, res) => {
  try {
    const aggregatedRoutes = {
      metro: {
        available: true,
        nextArrival: '08:02',
        cost: 40
      },
      bus: {
        available: true,
        nextArrival: '08:05',
        cost: 25
      },
      cab: {
        available: true,
        nextArrival: 'immediate',
        cost: 150
      },
      auto: {
        available: true,
        nextArrival: '08:03',
        cost: 80
      }
    }
    res.json({ success: true, data: aggregatedRoutes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
