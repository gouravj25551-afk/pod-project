import { Wallet as WalletIcon, CreditCard, History, Plus, Zap } from 'lucide-react'
import { useStore } from '../store'

export default function Wallet() {
  const { user, updateWallet } = useStore()

  const recentTransactions = [
    { id: 1, type: 'payment', description: 'Metro Blue Line Journey', amount: -40, date: '2026-04-21 08:00', icon: '🚇' },
    { id: 2, type: 'topup', description: 'Wallet Top-up', amount: 500, date: '2026-04-20 15:30', icon: '💰' },
    { id: 3, type: 'payment', description: 'Uber Ride to Office', amount: -150, date: '2026-04-20 08:15', icon: '🚕' },
    { id: 4, type: 'payment', description: 'Bus Journey', amount: -25, date: '2026-04-19 17:45', icon: '🚌' },
    { id: 5, type: 'topup', description: 'Auto Top-up Enabled', amount: 1000, date: '2026-04-18 10:00', icon: '🔄' },
  ]

  const paymentMethods = [
    { id: 1, type: 'UPI', details: 'gaurav@upi', primary: true },
    { id: 2, type: 'Credit Card', details: '**** **** **** 1234', primary: false },
    { id: 3, type: 'Debit Card', details: '**** **** **** 5678', primary: false },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">💳 Unified Mobility Wallet</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Main Wallet */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-lg shadow-lg mb-6">
            <p className="text-sm opacity-90 mb-2">Current Balance</p>
            <h2 className="text-4xl font-bold mb-6">₹{user.walletBalance}</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-700 bg-opacity-50 p-3 rounded-lg">
                <p className="text-xs opacity-90">This Month Spent</p>
                <p className="text-2xl font-bold">₹2,340</p>
              </div>
              <div className="bg-blue-700 bg-opacity-50 p-3 rounded-lg">
                <p className="text-xs opacity-90">Average Trip Cost</p>
                <p className="text-2xl font-bold">₹85</p>
              </div>
            </div>

            <button className="w-full bg-white text-blue-600 px-4 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
              <Plus size={20} />
              Add Money to Wallet
            </button>
          </div>

          {/* Top-up Quick Actions */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Top-up</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[100, 250, 500, 1000, 2000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => updateWallet(amount)}
                  className="bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 border-2 border-blue-600 px-4 py-3 rounded-lg font-bold transition-colors"
                >
                  ₹{amount}
                </button>
              ))}
            </div>
          </div>

          {/* Auto Top-up */}
          <div className="bg-green-50 p-6 rounded-lg shadow-md border-l-4 border-green-600 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <Zap size={24} className="text-green-600 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900">Auto Top-up Enabled</h4>
                  <p className="text-sm text-gray-700 mt-1">
                    Automatic top-up of ₹500 when balance falls below ₹200
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Payment method: UPI (gaurav@upi)</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>
          </div>

          {/* Transaction History */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <History size={24} />
              Recent Transactions
            </h3>
            <div className="space-y-3">
              {recentTransactions.map((txn) => (
                <div key={txn.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{txn.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{txn.description}</p>
                      <p className="text-xs text-gray-600">{txn.date}</p>
                    </div>
                  </div>
                  <p className={`font-bold text-lg ${txn.type === 'topup' ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.type === 'topup' ? '+' : '-'} ₹{Math.abs(txn.amount)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Payment Methods */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard size={24} />
              Payment Methods
            </h3>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    method.primary
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{method.type}</p>
                      <p className="text-xs text-gray-600">{method.details}</p>
                    </div>
                    {method.primary && (
                      <span className="text-xs font-bold text-blue-600 bg-blue-200 px-2 py-1 rounded">
                        Primary
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <button className="w-full text-blue-600 font-semibold py-2 border-2 border-dashed border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                + Add Payment Method
              </button>
            </div>
          </div>

          {/* Wallet Stats */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4">📊 Statistics</h3>
            <div className="space-y-3">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Trips This Month</p>
                <p className="text-2xl font-bold text-blue-600">24</p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Money Saved</p>
                <p className="text-2xl font-bold text-green-600">₹420</p>
              </div>
              <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-3 rounded-lg">
                <p className="text-xs text-gray-600">Miles/Points</p>
                <p className="text-2xl font-bold text-orange-600">2,340</p>
              </div>
            </div>
          </div>

          {/* Referral Program */}
          <div className="bg-purple-50 p-6 rounded-lg shadow-md border-l-4 border-purple-600">
            <h4 className="font-bold text-gray-900 mb-2">🎁 Referral Bonus</h4>
            <p className="text-sm text-gray-700 mb-3">
              Invite friends and earn ₹100 per successful signup!
            </p>
            <button className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
              Share & Earn
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
