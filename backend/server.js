import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { Server } from 'socket.io'
import http from 'http'

dotenv.config()

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for mobile access
    methods: ['GET', 'POST']
  }
})

// Middleware
app.use(cors({
  origin: '*',
  credentials: true
}))
app.use(express.json())

// Routes
import routeRoutes from './routes/routes.js'
import userRoutes from './routes/users.js'
import paymentRoutes from './routes/payments.js'
import trackingRoutes from './routes/tracking.js'

app.use('/api/routes', routeRoutes)
app.use('/api/users', userRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/tracking', trackingRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running', timestamp: new Date() })
})

// Socket.IO for real-time tracking
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`)
  
  socket.on('subscribe_tracking', (tripId) => {
    socket.join(`trip_${tripId}`)
    console.log(`User subscribed to trip: ${tripId}`)
  })
  
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`)
  })
})

// Simulate real-time vehicle updates
setInterval(() => {
  io.emit('vehicle_update', {
    timestamp: new Date(),
    vehicles: [
      {
        id: 'METRO_BL_001',
        lat: 28.6139,
        lng: 77.2090,
        status: 'in_transit'
      }
    ]
  })
}, 5000)

const PORT = process.env.PORT || 4000

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📱 Access from mobile: http://10.7.12.39:${PORT}`)
})

export default app
