import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [registerNo, setRegisterNo] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function showMessage(text, type = 'info') {
    alert(text) // Simple alert for now, could be replaced with a toast
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!registerNo || !password) {
      setError('Please fill in all fields')
      return
    }

    // Validate register number format (e.g., 21CSE001)
    const regNoPattern = /^\d{2}[A-Z]{3}\d{3}$/
    if (!regNoPattern.test(registerNo)) {
      setError('Invalid register number format (e.g., 21CSE001)')
      return
    }

    setLoading(true)

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.registerNo === registerNo)

    if (!user || user.password !== password) {
      setError('Invalid register number or password')
      setLoading(false)
      return
    }

    // Successful login
    setTimeout(() => {
      setLoading(false)
      // Store logged in user info (in a real app, you'd store a token instead)
      localStorage.setItem('currentUser', JSON.stringify({
        registerNo: user.registerNo,
        firstName: user.firstName,
        lastName: user.lastName
      }))
      showMessage('Login successful! Redirecting...', 'success')
      navigate('/complaint')
    }, 1000)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-3">Your Voice Matters</h2>
        <p className="text-slate-600 text-center mb-4">Share your concerns with us anonymously and securely. Together we can make our college better.</p>

        <ul className="space-y-3">
          <li className="p-3 bg-slate-50 rounded border-l-4 border-indigo-600">Safe &amp; Anonymous Reporting</li>
          <li className="p-3 bg-slate-50 rounded border-l-4 border-indigo-600">Secure &amp; Encrypted Platform</li>
          <li className="p-3 bg-slate-50 rounded border-l-4 border-indigo-600">Quick Response &amp; Resolution</li>
          <li className="p-3 bg-slate-50 rounded border-l-4 border-indigo-600">Track Your Complaint Status</li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-xl font-semibold text-center text-slate-900">Student Login</h3>
        <p className="text-center text-slate-600 mb-4">Enter your credentials to continue</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700">Register Number</label>
            <input
              type="text"
              value={registerNo}
              onChange={e => setRegisterNo(e.target.value.toUpperCase())}
              required
              className="mt-1 w-full p-2 border rounded"
              placeholder="e.g., 21CSE001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="mt-1 w-full p-2 border rounded"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded font-semibold hover:bg-indigo-700 transition-colors"
          >
            {loading ? 'Logging in...' : 'Login to Dashboard'}
          </button>
        </form>

        <div className="text-center mt-4">
          <Link to="/register" className="text-indigo-600 hover:underline">
            New student? Register here
          </Link>
        </div>
      </div>
    </div>
  )
}
