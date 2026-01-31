
const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {
  const { name, email, password } = req.body

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  })

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  )

  res.json({ message: 'User registered successfully', token })
}

exports.login = async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })
  if (!user) return res.status(400).json({ message: 'User not found' })

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) return res.status(400).json({ message: 'Wrong password' })

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  )

  res.cookie('token', token, { httpOnly: true, maxAge: 3600000 })
  res.json({ message: 'Login successful' })
}

exports.profile = async (req, res) => {
  res.json({
    success: true,
    data: {
      name: req.user.name,
      email: req.user.email
    }
  })
}

exports.verifyEmail = async (req, res) => {
  const { token } = req.params

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)
    if (!user) return res.status(400).json({ success: false, message: 'Invalid token' })

    user.isVerified = true
    await user.save()

    res.json({ success: true, message: 'Email verified' })
  } catch (err) {
    res.status(400).json({ success: false, message: 'Invalid token' })
  }
}
