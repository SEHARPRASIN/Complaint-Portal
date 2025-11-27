import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ComplaintForm() {
  const [type, setType] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  function showMessage(msg, type = 'info') {
    alert(msg)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!type || !title || !description || !priority) {
      showMessage('Please fill in all required fields', 'error')
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      showMessage('Complaint submitted successfully! Thank you.', 'success')
      // reset form
      setType('')
      setTitle('')
      setDescription('')
      setPriority('')
      setAnonymous(false)
    }, 900)
  }

  return (
    <div className="bg-white rounded-lg p-6 shadow">
      <a onClick={() => navigate('/')} className="inline-block mb-4 text-sm text-gray-700 bg-gray-200 px-3 py-1 rounded cursor-pointer">← Back to Login</a>

      <h2 className="text-2xl font-bold text-indigo-900 text-center mb-4">Submit Your Complaint</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold">Complaint Type</label>
          <select value={type} onChange={e => setType(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded">
            <option value="">Select complaint type</option>
            <option value="academic">Academic Issues</option>
            <option value="infrastructure">Infrastructure Problems</option>
            <option value="faculty">Faculty Related</option>
            <option value="administration">Administration</option>
            <option value="hostel">Hostel Facilities</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold">Complaint Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded" placeholder="Brief title of your complaint" required />
        </div>

        <div>
          <label className="block font-semibold">Detailed Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded h-40 resize-y" placeholder="Please describe your complaint in detail..." required />
        </div>

        <div>
          <label className="block font-semibold">Priority Level</label>
          <select value={priority} onChange={e => setPriority(e.target.value)} className="mt-1 w-full px-3 py-2 border rounded" required>
            <option value="">Select priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <input id="anon" type="checkbox" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} />
          <label htmlFor="anon" className="text-sm">Submit anonymously (your identity will be hidden)</label>
        </div>

        <button disabled={submitting} type="submit" className="w-full bg-indigo-600 text-white py-2 rounded font-bold">{submitting ? 'Submitting...' : 'Submit Complaint'}</button>
      </form>
    </div>
  )
}
