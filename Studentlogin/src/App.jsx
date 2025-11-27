import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import ComplaintForm from './components/ComplaintForm'

function Header() {
  return (
    <header className="bg-white shadow rounded p-4 mb-6 border-l-4 border-slate-900">
      <div className="flex items-center gap-4 justify-start flex-wrap w-full">
        <div className="flex-shrink-0">
          <img src="/MyGenlogo.jpg" alt="My Gen" className="w-14 h-14 rounded-full border-2 border-slate-900 object-cover" />
        </div>
          <div className="flex-1 flex justify-center">
            <div className="text-center">
              <h1 className="text-slate-950 font-bold text-xl">My Gen</h1>
              <div className="text-xs font-bold text-slate-500">Your future is created by what you do today, not tomorrow.</div>
            </div>
          </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="text-center text-slate-600 mt-8 text-sm">My Gen Complaint Box System © 2023 | Making Campus Life Better</footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-5">
      <div className="max-w-5xl mx-auto">
        <Header />

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/complaint" element={<ComplaintForm />} />
        </Routes>

        <Footer />
      </div>
    </div>
  )
}
