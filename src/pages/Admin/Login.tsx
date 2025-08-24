export default function AdminLogin() {
  return (
    <div className="min-h-screen bg-blue-700 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-indigo-700">Admin Login</h2>
        <input className="w-full mb-4 px-4 py-2 border rounded" type="text" placeholder="Username" />
        <input className="w-full mb-6 px-4 py-2 border rounded" type="password" placeholder="Password" />
        <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-2 rounded shadow hover:scale-105 transition">
          Sign In
        </button>
      </div>
    </div>
  )
}