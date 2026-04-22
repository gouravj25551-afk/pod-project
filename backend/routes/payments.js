import express from 'express'

const router = express.Router()

// Process payment
router.post('/process', (req, res) => {
  try {
    const { amount, paymentMethod } = req.body
    
    // Simulate payment processing
    const transactionId = `TXN_${Date.now()}`
    
    res.json({
      success: true,
      data: {
        transactionId,
        amount,
        paymentMethod,
        status: 'completed',
        timestamp: new Date()
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Top-up wallet
router.post('/topup', (req, res) => {
  try {
    const { amount } = req.body
    const userId = req.headers['x-user-id'] || '1'
    
    res.json({
      success: true,
      data: {
        userId,
        topupAmount: amount,
        newBalance: 5000 + amount,
        timestamp: new Date()
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get wallet balance
router.get('/wallet/balance', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || '1'
    
    res.json({
      success: true,
      data: {
        userId,
        balance: 5000,
        lastUpdated: new Date()
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get transaction history
router.get('/transactions', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || '1'
    const transactions = [
      { id: 1, type: 'payment', amount: -40, description: 'Metro', date: '2026-04-21' },
      { id: 2, type: 'topup', amount: 500, description: 'Wallet Top-up', date: '2026-04-20' },
      { id: 3, type: 'payment', amount: -150, description: 'Uber Ride', date: '2026-04-20' }
    ]
    
    res.json({
      success: true,
      data: transactions
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
