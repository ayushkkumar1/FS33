const express = require('express')
const router = express.Router()

const {
  register,
  login,
  profile,
  verifyEmail
} = require('../controllers/auth.controller')

const auth = require('../middleware/auth.middleware')

router.post('/register', register)
router.post('/login', login)
router.get('/me', auth, profile)
router.get('/verify-email/:token', verifyEmail)

module.exports = router
