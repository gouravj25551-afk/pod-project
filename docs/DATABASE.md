## Database Schema

### MongoDB Collections

#### 1. Users
```javascript
{
  _id: ObjectId,
  email: String,
  phone: String,
  passwordHash: String,
  
  // Profile
  firstName: String,
  lastName: String,
  profilePicture: String,
  dateOfBirth: Date,
  gender: String,
  
  // Account
  status: String, // 'active', 'suspended', 'deleted'
  verifiedAt: Date,
  createdAt: Date,
  updatedAt: Date,
  lastLoginAt: Date,
  
  // Wallet
  walletBalance: Number,
  walletCurrency: String,
  
  // Preferences
  preferredMode: String, // 'cost', 'speed', 'comfort'
  language: String,
  timezone: String,
  
  // Settings
  notificationsEnabled: Boolean,
  dataCollectionConsent: Boolean,
  
  // Saved Data
  savedLocations: [
    {
      name: String,
      latitude: Number,
      longitude: Number,
      address: String,
      type: String // 'home', 'work', 'custom'
    }
  ],
  savedRoutes: [ObjectId],
  
  // Metrics
  totalTrips: Number,
  totalSpent: Number,
  totalSavings: Number
}
```

#### 2. Routes
```javascript
{
  _id: ObjectId,
  source: {
    name: String,
    latitude: Number,
    longitude: Number,
    address: String
  },
  destination: {
    name: String,
    latitude: Number,
    longitude: Number,
    address: String
  },
  
  // Route Details
  modes: [String], // ['metro', 'bus', 'auto', 'cab', 'walk', 'ebike']
  stops: [
    {
      order: Number,
      type: String, // 'start', 'transit', 'transfer', 'end'
      name: String,
      mode: String,
      duration: Number,
      distance: Number
    }
  ],
  
  // Metrics
  totalDuration: Number,
  totalDistance: Number,
  baseCost: Number,
  
  // Reliability
  reliabilityScore: Number,
  onTimePercentage: Number,
  avgDelay: Number,
  maxDelay: Number,
  delaysByHour: Map,
  
  // Stress Factors
  stressScore: Number,
  trafficDensity: Number,
  crowdLevel: Number,
  transferCount: Number,
  waitingTime: Number,
  
  // Features
  leastWalking: Boolean,
  fewestTransfers: Boolean,
  ecoFriendly: Boolean,
  carpoolAvailable: Boolean,
  
  // Analytics
  searchCount: Number,
  bookingCount: Number,
  userRating: Number,
  
  // Metadata
  createdAt: Date,
  updatedAt: Date,
  expiresAt: Date
}
```

#### 3. Trips
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  routeId: ObjectId,
  
  // Booking Info
  bookingTime: Date,
  startTime: Date,
  estimatedEndTime: Date,
  actualEndTime: Date,
  
  // Status
  status: String, // 'booked', 'in_transit', 'completed', 'cancelled'
  
  // Route Execution
  plannedDuration: Number,
  actualDuration: Number,
  plannedCost: Number,
  actualCost: Number,
  
  // Real-time Tracking
  currentLocation: {
    latitude: Number,
    longitude: Number,
    updatedAt: Date
  },
  estimatedArrival: Date,
  estimatedDelay: Number,
  
  // Vehicles Used
  vehicles: [
    {
      type: String,
      id: String,
      mode: String,
      startTime: Date,
      endTime: Date
    }
  ],
  
  // User Experience
  stressLevelReported: Number,
  energyLevelAtArrival: Number,
  feedback: String,
  rating: Number,
  
  // Metadata
  createdAt: Date,
  updatedAt: Date
}
```

#### 4. Transactions
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  tripId: ObjectId, // Optional
  
  // Transaction Details
  type: String, // 'payment', 'topup', 'refund', 'reward'
  amount: Number,
  currency: String,
  
  // Payment Method
  paymentMethod: String, // 'upi', 'card', 'wallet', 'bank'
  paymentGateway: String,
  referenceId: String,
  
  // Status
  status: String, // 'pending', 'completed', 'failed', 'reversed'
  
  // Details
  description: String,
  metadata: Object,
  
  // Timestamps
  initiatedAt: Date,
  completedAt: Date,
  createdAt: Date
}
```

#### 5. Vehicles
```javascript
{
  _id: ObjectId,
  vehicleId: String,
  type: String, // 'metro', 'bus', 'auto', 'cab', 'ebike'
  
  // Identity
  registrationNumber: String,
  operatorId: String,
  
  // Status
  currentStatus: String, // 'available', 'in_service', 'maintenance'
  currentLatitude: Number,
  currentLongitude: Number,
  heading: Number,
  speed: Number,
  
  // Capacity
  totalCapacity: Number,
  currentOccupancy: Number,
  occupancyPercentage: Number,
  
  // Line/Route
  lineId: String,
  currentStation: String,
  nextStation: String,
  
  // Metrics
  delayMinutes: Number,
  crowdDensity: String, // 'empty', 'moderate', 'crowded', 'packed'
  temperature: Number,
  
  // Metadata
  lastUpdated: Date,
  createdAt: Date
}
```

#### 6. Alerts
```javascript
{
  _id: ObjectId,
  tripId: ObjectId,
  userId: ObjectId,
  
  // Alert Info
  type: String, // 'delay', 'cancellation', 'crowding', 'weather', 'incident'
  severity: String, // 'info', 'warning', 'critical'
  title: String,
  message: String,
  
  // Context
  affectedVehicles: [String],
  affectedRoutes: [ObjectId],
  
  // Actions
  suggestedAction: String,
  alternativeRoute: ObjectId,
  
  // Status
  acknowledged: Boolean,
  acknowledgedAt: Date,
  
  // Metadata
  createdAt: Date,
  expiresAt: Date
}
```

#### 7. CarpoolGroups
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  
  // Members
  members: [
    {
      userId: ObjectId,
      role: String, // 'creator', 'member'
      joinedAt: Date
    }
  ],
  
  // Route Info
  commonSource: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  commonDestination: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  
  // Schedule
  recurringDays: [Number], // 0-6 (Mon-Sun)
  departureTime: String,
  
  // Cost Sharing
  sharedCostPerTrip: Number,
  costSplit: String, // 'equal', 'by_distance'
  
  // Stats
  totalTrips: Number,
  totalSavings: Number,
  
  // Status
  status: String, // 'active', 'inactive'
  createdAt: Date,
  updatedAt: Date
}
```

#### 8. Analytics
```javascript
{
  _id: ObjectId,
  date: Date,
  
  // User Metrics
  dailyActiveUsers: Number,
  newUsers: Number,
  totalTrips: Number,
  
  // Route Metrics
  populateRoutes: [String],
  averageRouteDuration: Number,
  averageRouteCost: Number,
  
  // Financial
  totalRevenue: Number,
  totalRefunds: Number,
  averageTransactionValue: Number,
  
  // User Experience
  averageStressScore: Number,
  averageReliabilityScore: Number,
  userSatisfactionRating: Number,
  
  // System Performance
  apiResponseTime: Number,
  errorRate: Number,
  uptime: Number
}
```

### Indexes

```javascript
// Users
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ phone: 1 })
db.users.createIndex({ createdAt: -1 })

// Routes
db.routes.createIndex({ 'source.latitude': 1, 'source.longitude': 1 })
db.routes.createIndex({ 'destination.latitude': 1, 'destination.longitude': 1 })
db.routes.createIndex({ modes: 1 })
db.routes.createIndex({ reliabilityScore: -1 })
db.routes.createIndex({ stressScore: 1 })

// Trips
db.trips.createIndex({ userId: 1 })
db.trips.createIndex({ routeId: 1 })
db.trips.createIndex({ startTime: -1 })
db.trips.createIndex({ status: 1 })
db.trips.createIndex({ userId: 1, createdAt: -1 })

// Transactions
db.transactions.createIndex({ userId: 1 })
db.transactions.createIndex({ tripId: 1 })
db.transactions.createIndex({ completedAt: -1 })
db.transactions.createIndex({ status: 1 })

// Vehicles
db.vehicles.createIndex({ vehicleId: 1 }, { unique: true })
db.vehicles.createIndex({ currentLatitude: 1, currentLongitude: 1 })
db.vehicles.createIndex({ type: 1 })
db.vehicles.createIndex({ lastUpdated: -1 })

// Analytics
db.analytics.createIndex({ date: -1 })
```

### Aggregation Pipelines

#### Top Routes by Booking
```javascript
db.routes.aggregate([
  { $match: { createdAt: { $gte: new Date(Date.now() - 30*24*60*60*1000) } } },
  { $sort: { bookingCount: -1 } },
  { $limit: 10 }
])
```

#### User Spending Analysis
```javascript
db.transactions.aggregate([
  { $match: { userId: ObjectId("..."), type: "payment" } },
  { $group: { _id: "$userId", totalSpent: { $sum: "$amount" } } }
])
```

#### Route Performance
```javascript
db.trips.aggregate([
  { $match: { routeId: ObjectId("...") } },
  { $group: {
    _id: "$routeId",
    avgDuration: { $avg: "$actualDuration" },
    avgCost: { $avg: "$actualCost" },
    avgRating: { $avg: "$rating" }
  }}
])
```

