## API Documentation

### Base URL
- **Development**: `http://localhost:5000/api`
- **Production**: `https://api.smartmobility.in/api`

### Authentication
All requests should include:
```
X-User-ID: <user-id>
```

---

## Routes API

### Search Routes
```
GET /routes/search

Query Parameters:
- source (string): Starting location
- destination (string): Ending location
- departureTime (string): HH:MM format

Response:
{
  success: boolean,
  query: { source, destination, departureTime },
  results: Route[],
  count: number
}
```

### Get Route Details
```
GET /routes/:id

Response:
{
  success: boolean,
  data: {
    id: number,
    source: string,
    destination: string,
    duration: number (minutes),
    cost: number (rupees),
    reliabilityScore: number (0-100),
    stressScore: number (0-5),
    description: string,
    stops: string[],
    eta: string,
    nextDeparture: string
  }
}
```

### Get Reliability Index
```
GET /routes/:id/reliability

Response:
{
  success: boolean,
  data: {
    routeId: number,
    overallReliability: number (0-100),
    onTimePercentage: number (0-100),
    avgDelay: number (minutes),
    maxDelay: number (minutes),
    delayPatterns: Object,
    historicalData: Array
  }
}
```

### Get Stress Index
```
GET /routes/:id/stress

Response:
{
  success: boolean,
  data: {
    routeId: number,
    overallScore: number (0-5),
    trafficDensity: number (0-10),
    crowdLevel: number (0-10),
    transferCount: number,
    waitingTime: number (minutes),
    factors: Object,
    recommendations: string[]
  }
}
```

---

## Users API

### Get Profile
```
GET /users/profile

Response:
{
  success: boolean,
  data: {
    id: string,
    name: string,
    email: string,
    walletBalance: number,
    preferredMode: string ('cost' | 'speed' | 'comfort'),
    savedLocations: Location[]
  }
}
```

### Update Profile
```
PUT /users/profile

Body:
{
  name?: string,
  email?: string,
  preferredMode?: string
}

Response:
{
  success: boolean,
  data: User
}
```

### Get User Stats
```
GET /users/stats

Response:
{
  success: boolean,
  data: {
    totalTrips: number,
    kmTraveled: number,
    moneySaved: number,
    carbonOffset: number,
    thisMonthSpent: number,
    averageTripCost: number
  }
}
```

---

## Payments API

### Process Payment
```
POST /payments/process

Body:
{
  amount: number,
  paymentMethod: string ('upi' | 'card' | 'wallet')
}

Response:
{
  success: boolean,
  data: {
    transactionId: string,
    amount: number,
    paymentMethod: string,
    status: string,
    timestamp: datetime
  }
}
```

### Top-up Wallet
```
POST /payments/topup

Body:
{
  amount: number
}

Response:
{
  success: boolean,
  data: {
    userId: string,
    topupAmount: number,
    newBalance: number,
    timestamp: datetime
  }
}
```

### Get Wallet Balance
```
GET /payments/wallet/balance

Response:
{
  success: boolean,
  data: {
    userId: string,
    balance: number,
    lastUpdated: datetime
  }
}
```

### Get Transactions
```
GET /payments/transactions

Response:
{
  success: boolean,
  data: Transaction[]
}
```

---

## Tracking API

### Get Live Tracking
```
GET /tracking/:tripId

Response:
{
  success: boolean,
  data: {
    tripId: string,
    status: string ('in_transit' | 'completed'),
    currentLocation: {
      lat: number,
      lng: number,
      address: string
    },
    progress: number (0-100),
    estimatedArrival: string,
    estimatedDelay: number (minutes),
    vehicles: Vehicle[],
    upcomingStops: Stop[],
    alerts: Alert[]
  }
}
```

### Get Vehicle Positions
```
GET /tracking/vehicles/positions

Response:
{
  success: boolean,
  data: Vehicle[]
}
```

### Get ETA
```
GET /tracking/:routeId/eta

Response:
{
  success: boolean,
  data: {
    routeId: string,
    estimatedArrival: string,
    estimatedDelay: number,
    confidence: number (0-1),
    factors: {
      trafficConditions: string,
      weatherConditions: string,
      incidentReports: Array
    }
  }
}
```

---

## Error Responses

All errors follow this format:
```
{
  error: string,
  errorCode: string,
  timestamp: datetime
}
```

### Common Error Codes
- `NOT_FOUND` (404): Route or user not found
- `INVALID_PARAMS` (400): Invalid query parameters
- `UNAUTHORIZED` (401): Missing or invalid user ID
- `SERVER_ERROR` (500): Internal server error

---

## Rate Limiting

- 1000 requests per hour per user
- Search endpoints: 100 requests per minute
- Tracking endpoints: No limit (real-time)

---

## Pagination

List endpoints support pagination:
```
GET /routes/search?page=1&limit=10

Response:
{
  success: boolean,
  data: [],
  pagination: {
    page: number,
    limit: number,
    total: number,
    pages: number
  }
}
```
