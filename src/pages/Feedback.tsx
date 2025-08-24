import FeedbackForm from '../components/FeedbackForm'

export default function FeedbackPage() {
  return (
    <div className="bg-blue-50 min-h-screen flex justify-center items-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-xl w-full">
        <h3 className="text-xl font-bold text-indigo-700 mb-4">Share your feedback</h3>
        <FeedbackForm />
      </div>
    </div>
  )
}