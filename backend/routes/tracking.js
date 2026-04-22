import express from 'express'

const router = express.Router()

// Get live tracking for a trip
router.get('/:tripId', (req, res) => {
  try {
    const { tripId } = req.params
    
    const trackingData = {
      tripId,
      status: 'in_transit',
      currentLocation: {
        lat: 28.6139,
        lng: 77.2090,
        address: 'Metro - Near Rajiv Chowk'
      },
      progress: 65,
      estimatedArrival: '08:45',
      estimatedDelay: 0,
      vehicles: [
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
      ],
      upcomingStops: [
        { station: 'Central Secretariat', time: '08:25', distance: '2 stops' },
        { station: 'Kasturba Nagar', time: '08:28', distance: '3 stops' },
        { station: 'Rajendra Place', time: '08:31', distance: '4 stops' }
      ],
      alerts: [
        { type: 'info', message: 'Metro running on schedule' },
        { type: 'warning', message: 'Light crowd expected at next station' }
      ]
    }
    
    res.json({ success: true, data: trackingData })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get real-time vehicle positions
router.get('/vehicles/positions', (req, res) => {
  try {
    const vehicles = [
      {
        id: 'METRO_BL_001',
        type: 'Metro',
        lat: 28.6139,
        lng: 77.2090,
        heading: 45,
        speed: 30
      },
      {
        id: 'BUS_DTC_001',
        type: 'Bus',
        lat: 28.6245,
        lng: 77.1855,
        heading: 120,
        speed: 20
      }
    ]
    
    res.json({ success: true, data: vehicles })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get ETA for route
router.get('/:routeId/eta', (req, res) => {
  try {
    const { routeId } = req.params
    
    const etaData = {
      routeId,
      estimatedArrival: '08:45',
      estimatedDelay: 0,
      confidence: 0.95,
      factors: {
        trafficConditions: 'light',
        weatherConditions: 'clear',
        incidentReports: []
      }
    }
    
    res.json({ success: true, data: etaData })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
