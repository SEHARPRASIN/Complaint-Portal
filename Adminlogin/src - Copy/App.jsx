import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './components/Login'
import ComplaintForm from './components/ComplaintForm'
import Register from './components/Register'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="max-w-5xl mx-auto bg-white rounded-lg shadow-md p-4 border-l-4 border-indigo-900">
        <div className="flex items-center gap-4 justify-start flex-wrap">
          <img src="/IIP.png" alt="IIP School Logo" className="w-18 h-16 rounded-full border-2 border-indigo-900 object-cover" />
          <div className="text-left flex-1">
            <h1 className="text-indigo-900 text-xl font-bold text-center">IIP LAXMI RAMAN SCHOOL CBSE</h1>
            <p className="text-sm text-gray-600 text-center">Laxmi Raman Nagar, Uthamapandiankulam</p>
            <div className="text-xs text-gray-500 text-center"> Tirunelveli-627351</div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto mt-6">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/complaint" element={<ComplaintForm />} />
        </Routes>
      </main>

      <footer className="max-w-5xl mx-auto mt-8 text-center text-sm text-gray-600">Laxmin Raman Complaint Box System © 2023 | Making Campus Life Better</footer>
    </div>
  )
}
