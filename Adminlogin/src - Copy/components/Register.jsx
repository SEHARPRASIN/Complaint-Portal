import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [regno, setRegno] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [std, setStd] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const passwordsMatch = password === confirm && password.length > 0

  function showMessage(msg) { alert(msg) }

  function handleSubmit(e) {
    e.preventDefault()
    if (!regno || !password || !std) {
      showMessage('Please fill in all fields')
      return
    }
    if (!passwordsMatch) {
      showMessage('Passwords do not match')
      return
    }
    // save to localStorage
    const key = 'complaint_users'
    const raw = localStorage.getItem(key)
    const users = raw ? JSON.parse(raw) : []

    // prevent duplicate regno
    if (users.find(u => u.regno === regno)) {
      showMessage('Register number already exists')
      return
    }

    users.push({ regno, password, std })
    localStorage.setItem(key, JSON.stringify(users))

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      showMessage('Registration successful! You can now login.')
      navigate('/')
    }, 500)
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg p-6 shadow">
      <a onClick={() => navigate('/')} className="inline-block mb-4 text-sm text-gray-700 bg-gray-200 px-3 py-1 rounded cursor-pointer">← Back to Login</a>
      <h2 className="text-2xl font-bold text-indigo-900 text-center mb-4">Student Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold">School Register No</label>
          <input value={regno} onChange={e => setRegno(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded" placeholder="e.g., S12345" required />
        </div>

        <div>
          <label className="block font-semibold">Password</label>
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="mt-1 w-full px-3 py-2 border rounded" placeholder="Choose a secure password" required />
        </div>

        <div>
          <label className="block font-semibold">Re-enter Password</label>
          <input value={confirm} onChange={e => setConfirm(e.target.value)} type="password" className={`mt-1 w-full px-3 py-2 border rounded ${confirm && !passwordsMatch ? 'border-red-500' : ''}`} placeholder="Re-enter your password" required />
          {confirm && !passwordsMatch && (
            <p className="text-sm text-red-600 mt-1">Passwords do not match</p>
          )}
        </div>

        <div>
          <label className="block font-semibold">Standard / Class</label>
          <input value={std} onChange={e => setStd(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded" placeholder="e.g., 10" required />
        </div>

        <button disabled={submitting || !passwordsMatch} type="submit" className="w-full bg-indigo-600 text-white py-2 rounded font-bold disabled:opacity-60">{submitting ? 'Registering...' : 'Register'}</button>
      </form>
    </div>
  )
}
