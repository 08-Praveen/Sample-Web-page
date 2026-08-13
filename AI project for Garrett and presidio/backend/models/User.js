import fs from 'fs/promises'
import path from 'path'
import bcrypt from 'bcryptjs'

const DB_PATH = process.env.DB_PATH || './database.json'

class UserDatabase {
  async initialize() {
    try {
      await fs.access(DB_PATH)
    } catch {
      // Database file doesn't exist, create it
      await this.save({ users: [] })
    }
  }

  async load() {
    try {
      const data = await fs.readFile(DB_PATH, 'utf-8')
      return JSON.parse(data)
    } catch {
      return { users: [] }
    }
  }

  async save(data) {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8')
  }

  async findUserByEmail(email) {
    const data = await this.load()
    return data.users.find(u => u.email.toLowerCase() === email.toLowerCase())
  }

  async findUserById(id) {
    const data = await this.load()
    return data.users.find(u => u.id === id)
  }

  async createUser(name, email, password) {
    const data = await this.load()

    // Check if user already exists
    if (data.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email already registered')
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create new user
    const newUser = {
      id: data.users.length > 0 ? Math.max(...data.users.map(u => u.id)) + 1 : 1,
      name,
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    }

    data.users.push(newUser)
    await this.save(data)

    // Return user without password
    return this.sanitizeUser(newUser)
  }

  async verifyPassword(email, password) {
    const user = await this.findUserByEmail(email)
    if (!user) {
      return null
    }

    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return null
    }

    return this.sanitizeUser(user)
  }

  sanitizeUser(user) {
    const { password, ...userWithoutPassword } = user
    return userWithoutPassword
  }

  async getAllUsers() {
    const data = await this.load()
    return data.users.map(u => this.sanitizeUser(u))
  }
}

export default new UserDatabase()
