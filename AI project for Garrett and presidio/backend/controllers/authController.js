import jwt from 'jsonwebtoken'
import UserDB from '../models/User.js'

// Generate JWT token
const generateToken = (userId, email) => {
  return jwt.sign(
    {
      userId,
      email
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    }
  )
}

export const authController = {
  // Register new user
  register: async (req, res) => {
    try {
      const { name, email, password } = req.body

      // Validate input
      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and password are required'
        })
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters'
        })
      }

      // Check if email is valid
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format'
        })
      }

      // Create user
      const user = await UserDB.createUser(name, email, password)

      // Generate token
      const token = generateToken(user.id, user.email)

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token,
        user
      })
    } catch (error) {
      if (error.message === 'Email already registered') {
        return res.status(409).json({
          success: false,
          message: error.message
        })
      }

      console.error('Registration error:', error.message)
      res.status(500).json({
        success: false,
        message: 'Registration failed. Please try again.'
      })
    }
  },

  // Login user
  login: async (req, res) => {
    try {
      const { email, password } = req.body

      // Validate input
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required'
        })
      }

      // Find user and verify password
      const user = await UserDB.verifyPassword(email, password)

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password'
        })
      }

      // Generate token
      const token = generateToken(user.id, user.email)

      res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        user
      })
    } catch (error) {
      console.error('Login error:', error.message)
      res.status(500).json({
        success: false,
        message: 'Login failed. Please try again.'
      })
    }
  },

  // Get current user (protected route)
  getCurrentUser: async (req, res) => {
    try {
      const user = await UserDB.findUserById(req.user.userId)

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        })
      }

      res.status(200).json({
        success: true,
        user
      })
    } catch (error) {
      console.error('Get user error:', error.message)
      res.status(500).json({
        success: false,
        message: 'Failed to fetch user data'
      })
    }
  },

  // Logout user
  logout: async (req, res) => {
    // In a real application with HTTP-only cookies, you would invalidate the token here
    // For this JWT implementation, logout is handled on the frontend by removing the token
    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    })
  }
}
