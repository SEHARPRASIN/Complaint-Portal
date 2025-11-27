import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ComplaintForm() {
  const [type, setType] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function showMessage(msg) {
    alert(msg)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!type || !title.trim() || !description.trim() || !priority) return showMessage('Please fill in all required fields!')
    if (description.trim().length < 10) return showMessage('Please provide a more detailed description (at least 10 characters)')

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      // Build complaint object
      const complaint = {
        id: Date.now(),
        complaintType: type,
        title: title,
        description: description,
        priority: priority,
        status: 'Pending',
        dateSubmitted: new Date().toISOString().slice(0, 10),
        studentName: anonymous ? 'Anonymous' : (localStorage.getItem('studentName') || 'Student'),
        studentId: anonymous ? 'Anonymous' : (localStorage.getItem('studentId') || 'STU000'),
        anonymous: anonymous
      };
      // Save to localStorage
      const prev = localStorage.getItem('complaints');
      const complaints = prev ? JSON.parse(prev) : [];
      complaints.push(complaint);
      localStorage.setItem('complaints', JSON.stringify(complaints));

      showMessage('Complaint submitted successfully! Your complaint ID: ' + complaint.id)
      // Reset
      setType('')
      setTitle('')
      setDescription('')
      setPriority('')
      setAnonymous(false)

      setTimeout(() => {
        if (confirm('Complaint submitted! Would you like to submit another complaint?')) {
          // nothing
        } else {
          navigate('/')
        }
      }, 300)
    }, 1000)
  }

  return (
    <div className="complaint-form bg-white p-6 rounded shadow">
      <a href="#" onClick={(e) => {e.preventDefault(); navigate('/')}} className="inline-block mb-4 bg-slate-600 text-white px-4 py-2 rounded">← Back to Login</a>

      <h2 className="text-2xl font-bold text-slate-900 text-center mb-4">Submit Your Complaint</h2>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl mx-auto">
        <div>
          <label className="block mb-1 font-medium">Complaint Type</label>
          <select value={type} onChange={e => setType(e.target.value)} required className="w-full p-2 border rounded">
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
          <label className="block mb-1 font-medium">Complaint Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} required className="w-full p-2 border rounded" placeholder="Brief title of your complaint" />
        </div>

        <div>
          <label className="block mb-1 font-medium">Detailed Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} required className="w-full p-2 border rounded h-36" placeholder="Please describe your complaint in detail..."></textarea>
        </div>

        <div>
          <label className="block mb-1 font-medium">Priority Level</label>
          <select value={priority} onChange={e => setPriority(e.target.value)} required className="w-full p-2 border rounded">
            <option value="">Select priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <input id="anonymous" type="checkbox" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} />
          <label htmlFor="anonymous">Submit anonymously (your identity will be hidden)</label>
        </div>

        <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded">{loading ? 'Submitting Complaint...' : 'Submit Complaint'}</button>
      </form>
    </div>
  )
}
