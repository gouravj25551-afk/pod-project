import { create } from 'zustand'

export const useStore = create((set) => ({
  user: {
    id: '1',
    name: 'Gaurav Jain',
    email: 'gaurav@example.com',
    walletBalance: 5000,
    preferredMode: 'cost', // 'cost', 'speed', 'comfort'
    savedLocations: [
      { name: 'Home', lat: 28.6139, lng: 77.2090 },
      { name: 'Office', lat: 28.5244, lng: 77.1855 },
    ]
  },
  
  searchResults: [],
  selectedRoute: null,
  
  updateWallet: (amount) => set((state) => ({
    user: { ...state.user, walletBalance: state.user.walletBalance + amount }
  })),
  
  setSearchResults: (results) => set({ searchResults: results }),
  setSelectedRoute: (route) => set({ selectedRoute: route }),
  
  updateUserPreference: (preference) => set((state) => ({
    user: { ...state.user, preferredMode: preference }
  })),
}))
