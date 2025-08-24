import { useState } from 'react'

export default function FeedbackForm() {
  const [feedback, setFeedback] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFeedback('')
    // Send feedback to API here
  }

  return submitted ? (
    <div className="text-green-600 font-semibold">Thank you for your feedback!</div>
  ) : (
    <form onSubmit={handleSubmit}>
      <textarea
        value={feedback}
        onChange={e => setFeedback(e.target.value)}
        className="w-full h-32 p-3 border rounded-lg resize-none mb-4"
        placeholder="Your thoughts, suggestions, or issues…"
        required
      />
      <button
        type="submit"
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 px-6 rounded-full font-bold shadow hover:scale-105 transition"
      >
        Submit
      </button>
    </form>
  )
}