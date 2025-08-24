const features = [
  {
    title: 'AI Search',
    desc: 'Instant answers powered by intelligent AI.',
    color: 'from-indigo-500 to-purple-500',
    icon: '🤖',
  },
  {
    title: 'Expert Q&A',
    desc: 'Get insights from real human experts.',
    color: 'from-purple-500 to-pink-500',
    icon: '👩‍🏫',
  },
  {
    title: 'Secure Admin',
    desc: 'Robust admin tools and analytics dashboard.',
    color: 'from-blue-500 to-indigo-500',
    icon: '🔒',
  },
  {
    title: 'Feedback System',
    desc: 'We value your input for improvement.',
    color: 'from-green-400 to-blue-400',
    icon: '💡',
  }
]

export default function FeatureCards() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-4 w-full max-w-5xl mx-auto">
      {features.map(f => (
        <div key={f.title}
             className={`rounded-xl p-6 bg-gradient-to-br ${f.color} text-white shadow-lg flex flex-col items-center`}>
          <div className="text-4xl mb-2">{f.icon}</div>
          <div className="font-bold text-lg">{f.title}</div>
          <div className="mt-2 text-sm">{f.desc}</div>
        </div>
      ))}
    </div>
  )
}