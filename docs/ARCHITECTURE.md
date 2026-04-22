## System Architecture

### Overview

The Smart Mobility Dashboard is built on a modern client-server architecture with real-time capabilities.

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                             │
│                  (React 18 + Vite + Tailwind)                    │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐   │
│  │   Dashboard      │  │  Route Details   │  │  Live Track  │   │
│  │   Components     │  │  & Analysis      │  │  & Map       │   │
│  └──────────────────┘  └──────────────────┘  └──────────────┘   │
│                                                                   │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                    ┌──────────┴──────────┐
                    │   Axios (HTTP)      │
                    │   Socket.IO         │
                    └──────────┬──────────┘
                               │
┌──────────────────────────────┴──────────────────────────────────┐
│                    Express.js API Server                        │
│                   (Node.js + Port 5000)                         │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  Routes API  │  │  Users API   │  │ Payments API │           │
│  │              │  │              │  │              │           │
│  │ - Search     │  │ - Profile    │  │ - Process    │           │
│  │ - Details    │  │ - Stats      │  │ - Top-up     │           │
│  │ - Reliability│  │ - Prefs      │  │ - Balance    │           │
│  │ - Stress     │  │              │  │ - History    │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                   │
│  ┌──────────────────────────────────┐                           │
│  │      Tracking API                │                           │
│  │  (Real-time via Socket.IO)       │                           │
│  │  - Live positions                │                           │
│  │  - ETA updates                   │                           │
│  │  - Vehicle tracking              │                           │
│  └──────────────────────────────────┘                           │
│                                                                   │
└──────────────────────────────┬──────────────────────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
        ▼                      ▼                      ▼
   ┌─────────────┐   ┌──────────────────┐   ┌──────────────┐
   │  MongoDB    │   │   Redis Cache    │   │  Third-Party │
   │  Database   │   │  (Performance)   │   │  APIs        │
   │             │   │                  │   │              │
   │ - Users     │   │ - Route Cache    │   │ - Maps       │
   │ - Routes    │   │ - Live Data      │   │ - Uber/Ola   │
   │ - Payments  │   │ - Sessions       │   │ - Metro      │
   │ - Tracking  │   │                  │   │ - Payments   │
   └─────────────┘   └──────────────────┘   └──────────────┘
```

### Frontend Architecture

#### Component Hierarchy
```
App.jsx
├── Navigation
├── Routes
│   ├── Dashboard
│   │   ├── RouteSearch
│   │   ├── CostTimeComparison
│   │   ├── RouteCard
│   │   ├── ReliabilityIndex
│   │   ├── StressIndex
│   │   └── LastMileConnector
│   ├── RouteSearch
│   │   └── [Similar components]
│   ├── RouteDetails
│   │   ├── ReliabilityIndex
│   │   ├── StressIndex
│   │   └── LastMileConnector
│   ├── LiveTracking
│   │   ├── Map Placeholder
│   │   ├── Trip Progress
│   │   ├── Vehicle Info
│   │   └── Upcoming Stops
│   ├── Wallet
│   │   ├── WalletCard
│   │   ├── Transactions
│   │   └── PaymentMethods
│   └── UserProfile
│       ├── ProfileCard
│       ├── Preferences
│       └── Settings
```

#### State Management (Zustand)
```
Global Store
├── user (Profile, wallet, preferences)
├── searchResults (Route data)
├── selectedRoute (Current route details)
└── Actions (Update wallet, set results, etc.)
```

### Backend Architecture

#### API Layers
```
Routes Layer (Express)
├── /api/routes
├── /api/users
├── /api/payments
└── /api/tracking
      │
      ├── Validation Layer
      │
      ├── Service Layer
      │   ├── RouteService
      │   ├── UserService
      │   ├── PaymentService
      │   └── TrackingService
      │
      └── Data Layer
          ├── Database Models
          ├── Cache Layer
          └── External APIs
```

#### Real-Time Communication
```
Socket.IO Server
│
├── Events
│   ├── subscribe_tracking (Client → Server)
│   ├── vehicle_update (Server → Client)
│   └── eta_update (Server → Client)
│
└── Rooms
    ├── trip_<id> (Trip-specific updates)
    ├── notifications (User notifications)
    └── admin (System broadcasts)
```

### Data Flow

#### Search Route Flow
```
User Input (From → To → Time)
    ↓
API Call: GET /api/routes/search
    ↓
Server Aggregates Data:
  ├── Google Maps API (walking routes)
  ├── Uber/Ola API (ride-sharing)
  ├── DMRC API (metro data)
  ├── DTC API (bus data)
  └── Rapido API (auto/e-bike)
    ↓
Combine + Sort by:
  ├── Cost
  ├── Time
  ├── Reliability
  └── Stress Score
    ↓
Return Results with Metadata
    ↓
Frontend Renders RouteCards
```

#### Live Tracking Flow
```
User Books Trip
    ↓
Socket.IO Connect: subscribe_tracking(tripId)
    ↓
Server Updates Location Every 5s:
  ├── Get vehicle position
  ├── Calculate ETA
  ├── Check delays
  └── Generate alerts
    ↓
Emit vehicle_update to Client
    ↓
Real-time Map Updates + ETA Refresh
```

### Scalability Considerations

#### Performance Optimization
1. **Frontend**
   - Code splitting with lazy loading
   - Image optimization
   - Local caching with localStorage
   - Debouncing on search inputs

2. **Backend**
   - API request caching (Redis)
   - Database indexing
   - Connection pooling
   - Rate limiting

3. **Real-time**
   - Socket.IO namespaces for isolation
   - Message compression
   - Horizontal scaling with Redis adapter

#### Database Schema (MongoDB)
```
Users Collection
- _id, email, passwordHash, profile, wallet, preferences

Routes Collection
- _id, source, destination, modes, cost, duration, 
  reliability_score, stress_score, created_at

Trips Collection
- _id, userId, routeId, startTime, endTime, actualCost, 
  actualDuration, feedback

Transactions Collection
- _id, userId, tripId, amount, type, status, timestamp

Vehicles Collection
- _id, type, line, currentLat, currentLng, capacity, 
  occupancy, status, lastUpdated
```

### Security Architecture

1. **Authentication**
   - JWT for API authentication
   - Session management with Socket.IO

2. **Data Protection**
   - TLS 1.3 for all HTTPS
   - AES-256 encryption for sensitive data
   - Password hashing with bcrypt

3. **Privacy**
   - Location data not stored permanently
   - GDPR/DPDP compliant
   - Rate limiting against abuse

### Deployment Strategy

#### Development
```
Frontend: Vite Dev Server (localhost:3000)
Backend: Nodemon (localhost:5000)
Database: Local MongoDB instance
```

#### Production
```
Frontend: Static build on CDN
Backend: Docker container on cloud
Database: Managed MongoDB Atlas
Cache: Redis on cloud
```

### Technology Decisions

| Component | Choice | Reason |
|-----------|--------|--------|
| Frontend | React | Large ecosystem, reusable components |
| Build Tool | Vite | Fast development, optimized builds |
| Styling | Tailwind | Utility-first, responsive design |
| Charts | Recharts | Lightweight, composable |
| Backend | Express | Fast, minimal, widely used |
| Real-time | Socket.IO | Reliable, cross-browser support |
| Database | MongoDB | Flexible schema, scalable |
| Cache | Redis | High performance, perfect for real-time |
| Auth | JWT | Stateless, API-friendly |

