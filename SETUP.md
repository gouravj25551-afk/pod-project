# Smart Mobility Dashboard - Development Setup Guide

## Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Redis (optional, for caching)

### Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Frontend will start at: `http://localhost:3000`

### Setup Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend will start at: `http://localhost:5000`

## Features Walkthrough

### 1. Dashboard (`/`)
- Multi-modal route search and comparison
- Cost vs Time comparison panel
- Route reliability and stress indices
- Last-mile connectivity options
- Quick stats overview

### 2. Route Search (`/search`)
- Advanced route search with filters
- Sort by cost, time, or comfort
- View all transport modes

### 3. Route Details (`/route/:id`)
- Step-by-step route navigation
- Real-time reliability metrics
- Stress factor analysis
- Last-mile options
- Booking confirmation

### 4. Live Tracking (`/tracking`)
- Real-time vehicle positioning
- Journey progress tracking
- ETA updates and alerts
- Upcoming stops timeline
- Emergency SOS button

### 5. Wallet (`/wallet`)
- Unified mobility wallet
- Quick top-up buttons
- Transaction history
- Auto top-up settings
- Referral program
- Payment methods management

### 6. User Profile (`/profile`)
- Profile information
- Travel preferences (Cost/Speed/Comfort)
- Saved locations management
- Achievement badges
- Privacy and security settings
- Carpool group management

## Key Components Reference

### Route Aggregation
- Shows all available routes (Metro, Bus, Auto, Cab)
- Real-time availability from third-party APIs
- Automatic mode combination suggestions

### Reliability Index
- Historical delay patterns by time of day
- On-time percentage tracking
- Delay statistics and confidence intervals
- Smart recommendations for buffer times

### Stress Index
- Multi-factor assessment:
  - Traffic density
  - Crowd levels
  - Number of transfers
  - Waiting time
- Personalized energy impact predictions
- Mode-specific recommendations

### Last-Mile Connector
- Auto-rickshaw, Cab, E-Bike, Walk options
- Distance, duration, and cost comparison
- Real-time availability status
- Smart recommendations based on user profile

### Energy Optimization
- Filter by least walking
- Fewest transfers
- Least crowded routes
- Eco-friendly options
- Quick preset buttons for different moods

## API Endpoints

All endpoints are prefixed with `/api`

```
GET    /routes/search
GET    /routes/:id
GET    /routes/:id/reliability
GET    /routes/:id/stress

GET    /users/profile
PUT    /users/profile
POST   /users/preferences

POST   /payments/process
POST   /payments/topup
GET    /payments/wallet/balance

GET    /tracking/:tripId
GET    /tracking/vehicles/positions
```

## Mock Data

The application includes realistic mock data:
- 4 different route options per search
- Historical reliability data (87% average)
- Real stress factors (2.5/5 average)
- Sample last-mile options
- User profile with saved locations
- Transaction history
- Achievement badges

## Deployment

### Frontend
```bash
cd frontend
npm run build
# Deploy dist/ folder to CDN or static hosting
```

### Backend
```bash
# Using Docker
docker build -t smart-mobility-api .
docker run -p 5000:5000 smart-mobility-api

# Or traditional server
npm install
npm start
```

## Testing

```bash
# Frontend (when Vitest is set up)
cd frontend
npm run test

# Backend
cd backend
npm run test
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Database Connection Issues
- Ensure MongoDB is running: `brew services start mongodb-community`
- Check MongoDB Atlas connection string in `.env`
- Verify network access in Atlas settings

### Socket.IO Connection Failed
- Clear browser cache
- Check CORS settings in backend
- Verify frontend URL matches server configuration

## Next Steps for Production

1. **Database Integration**
   - Replace mock data with actual MongoDB connections
   - Set up proper authentication (JWT)

2. **Third-Party API Integration**
   - Integrate real Google Maps API
   - Connect to Uber/Ola APIs
   - Set up Metro and Bus data sources
   - Payment gateway integration

3. **Advanced Features**
   - Implement AI-based route recommendations
   - Build carpool matching algorithm
   - Set up predictive alerts
   - Add multi-language support

4. **Performance**
   - Implement Redis caching
   - Set up CDN for frontend
   - Add load balancing
   - Optimize database queries

5. **Monitoring & Analytics**
   - Set up error tracking (Sentry)
   - Implement user analytics (Mixpanel)
   - Add performance monitoring
   - Create admin dashboard

## Support & Documentation

- API Documentation: `docs/API.md`
- Architecture Overview: `docs/ARCHITECTURE.md`
- Database Schema: `docs/DATABASE.md`
- Product Requirements: Root `README.md`

---

**Built with ❤️ by Group 13**
