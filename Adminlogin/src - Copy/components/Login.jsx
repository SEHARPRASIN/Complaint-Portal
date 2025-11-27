import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Optional: use a register number pattern (e.g., alphanumeric)
const registerRegex = /^[a-zA-Z0-9]{3,}$/; // Simplified regex

export default function Login() {
  const [register, setRegister] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function showMessage(message, type = 'info') {
    alert(message); // Replace with toast later
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!register || !password) {
      showMessage('Please fill in all fields!', 'error');
      return;
    }

    if (!registerRegex.test(register)) {
      showMessage('Please enter a valid register number!', 'error');
      return;
    }

    // validate against localStorage users
    const raw = localStorage.getItem('complaint_users')
    const users = raw ? JSON.parse(raw) : []
    const matched = users.find(u => u.regno === register && u.password === password)

    if (!matched) {
      showMessage('Invalid credentials or not registered', 'error')
      return
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showMessage('Login successful! Redirecting...', 'success');
      navigate('/complaint');
    }, 800);
  }

  function handleForgot(e) {
    e.preventDefault();
    const provided = window.prompt('Please enter your register number to reset password:');
    if (provided && registerRegex.test(provided)) {
      showMessage('Password reset link sent!', 'success');
    } else if (provided) {
      showMessage('Please enter a valid register number!', 'error');
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-lg p-6 shadow">
        <h2 className="text-2xl font-bold text-indigo-900 text-center">Your Voice Matters</h2>
        <p className="text-gray-600 mt-3 text-center">
          Share your concerns with us anonymously and securely. Together we can make our school better.
        </p>

        <div className="mt-6 space-y-3">
          <div className="p-3 bg-gray-50 rounded border-l-4 border-indigo-600 cursor-pointer hover:bg-indigo-100 transition-colors duration-200">
            Safe & Anonymous Reporting
          </div>
          <div className="p-3 bg-gray-50 rounded border-l-4 border-indigo-600 cursor-pointer hover:bg-indigo-100 transition-colors duration-200">
            Secure & Encrypted Platform
          </div>
          <div className="p-3 bg-gray-50 rounded border-l-4 border-indigo-600 cursor-pointer hover:bg-indigo-100 transition-colors duration-200">
            Quick Response & Resolution
          </div>
          <div className="p-3 bg-gray-50 rounded border-l-4 border-indigo-600 cursor-pointer hover:bg-indigo-100 transition-colors duration-200">
            Track Your Complaint Status
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 shadow">
        <h3 className="text-xl font-bold text-indigo-900 text-center">Student Login</h3>
        <p className="text-gray-600 text-center mb-4">Enter your school credentials to continue</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold">School Register No</label>
            <input
              type="text"
              value={register}
              onChange={e => setRegister(e.target.value)}
              placeholder="Enter your school register number"
              className="mt-1 w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-1 w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded font-bold disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login to Dashboard'}
          </button>
        </form>

        <div className="text-center mt-3">
          <a href="#" onClick={handleForgot} className="text-indigo-600">
            Forgot your password?
          </a>
        </div>
        <div className="text-center mt-3">
          <a href="/register" className="text-indigo-600">New student? Register here</a>
        </div>
      </div>
    </div>
  );
}
