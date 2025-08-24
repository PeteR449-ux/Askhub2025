import { useAuth } from "../../context/AuthContext";

// These would be fetched from your backend/database in a real app
const stats = {
  activeUsers: 1234,
  totalQuestions: 54321,
  questionsToday: 150,
  questionsWeek: 900,
  questionsYesterday: 120,
  traffic: 10230,
};

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const todayIncrease = stats.questionsToday - stats.questionsYesterday;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-indigo-700 text-white p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold">AskHub Admin</h2>
          <div className="text-xs mt-2">{user?.email}</div>
        </div>
        <nav>
          <ul className="space-y-4">
            <li><a href="/admin/dashboard" className="hover:underline">Overview</a></li>
            <li><a href="#" className="hover:underline">Manage Questions</a></li>
            <li><a href="#" className="hover:underline">User Feedback</a></li>
          </ul>
        </nav>
        <button
          onClick={logout}
          className="mt-8 w-full bg-white text-indigo-700 font-bold rounded py-2 hover:bg-indigo-100"
        >
          Logout
        </button>
      </aside>
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-6 text-indigo-700">Dashboard Overview</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <StatCard title="Active Users" value={stats.activeUsers} />
          <StatCard title="Total Questions" value={stats.totalQuestions} />
          <StatCard title="Questions Today" value={stats.questionsToday} />
          <StatCard
            title="Today's Increase"
            value={todayIncrease > 0 ? `+${todayIncrease}` : todayIncrease}
            positive={todayIncrease > 0}
          />
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4 text-indigo-600">Weekly Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <StatCard title="Questions This Week" value={stats.questionsWeek} />
            <StatCard title="Traffic" value={stats.traffic} />
            <StatCard title="Questions Yesterday" value={stats.questionsYesterday} />
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  title,
  value,
  positive,
}: {
  title: string;
  value: number | string;
  positive?: boolean;
}) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-lg flex flex-col items-center">
      <div className={`text-2xl font-bold ${positive ? "text-green-600" : "text-indigo-700"}`}>
        {value}
      </div>
      <div className="text-sm text-gray-600 mt-2">{title}</div>
    </div>
  );
}