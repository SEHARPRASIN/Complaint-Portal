import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    registerNo: '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  // Password validation
  function validatePassword(password) {
    const minLength = 8
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumbers = /\d/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    const errors = []
    if (password.length < minLength) errors.push(`Password must be at least ${minLength} characters`)
    if (!hasUpperCase) errors.push('Password must contain at least one uppercase letter')
    if (!hasLowerCase) errors.push('Password must contain at least one lowercase letter')
    if (!hasNumbers) errors.push('Password must contain at least one number')
    if (!hasSpecialChar) errors.push('Password must contain at least one special character')

    return errors
  }

  function validateForm() {
    const errors = {}
    
    if (!formData.firstName.trim()) errors.firstName = 'First name is required'
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required'
    if (!formData.registerNo.trim()) errors.registerNo = 'Register number is required'
    
    // Register number format validation (example: assumes format like "21CSE001")
    const regNoPattern = /^\d{2}[A-Z]{3}\d{3}$/
    if (!regNoPattern.test(formData.registerNo)) {
      errors.registerNo = 'Invalid register number format (e.g., 21CSE001)'
    }

    // Password validation
    const passwordErrors = validatePassword(formData.password)
    if (passwordErrors.length > 0) {
      errors.password = passwordErrors
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    return errors
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validateForm()
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    
    // Store user data in localStorage (in a real app, this would be a backend API call)
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    
    // Check if user already exists
    if (users.some(user => user.registerNo === formData.registerNo)) {
      setErrors({ registerNo: 'This register number is already registered' })
      setLoading(false)
      return
    }

    // Add new user
    const newUser = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      registerNo: formData.registerNo,
      password: formData.password // In a real app, this would be hashed
    }
    
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    // Success
    setTimeout(() => {
      setLoading(false)
      alert('Registration successful! Please login.')
      navigate('/')
    }, 1000)
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold text-slate-900 text-center mb-6">Student Registration</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter your first name"
            required
          />
          {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter your last name"
            required
          />
          {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Register Number</label>
          <input
            type="text"
            name="registerNo"
            value={formData.registerNo}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter your register number (e.g., 21CSE001)"
            required
          />
          {errors.registerNo && <p className="text-red-500 text-xs mt-1">{errors.registerNo}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Create your password"
            required
          />
          {errors.password && Array.isArray(errors.password) && (
            <ul className="text-red-500 text-xs mt-1 list-disc pl-4">
              {errors.password.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Confirm your password"
            required
          />
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded font-semibold hover:bg-indigo-700 transition-colors"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <div className="text-center mt-4">
        <button onClick={() => navigate('/')} className="text-indigo-600 hover:underline">
          Already registered? Login
        </button>
      </div>
    </div>
  )
}