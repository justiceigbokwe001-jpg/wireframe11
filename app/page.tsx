'use client';

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 space-y-6 max-w-4xl mx-auto">
      {/* Onboarding */}
      <section className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Onboarding</h2>
        <p className="mb-3">Tell us your basics:</p>
        <div className="grid gap-2 sm:grid-cols-3">
          <input className="border rounded px-3 py-2" placeholder="Hours of sleep last night" />
          <input className="border rounded px-3 py-2" placeholder="Today's workout goal" />
          <input className="border rounded px-3 py-2" placeholder="Nutrition goal" />
        </div>
        <button className="mt-3 w-full sm:w-auto bg-black text-white rounded px-4 py-2">Continue</button>
      </section>

      {/* Daily Adaptive Plan */}
      <section className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Your Daily Plan</h2>
        <p className="text-sm text-gray-600 mb-2">
          Based on your sleep (5h) and yesterday’s workout, today’s plan is:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Lighter workout: 20-min walk</li>
          <li>Extra 40g carbs for recovery</li>
          <li>Focus on early bedtime</li>
        </ul>
      </section>

      {/* Logging */}
      <section className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Log Today</h2>
        <div className="flex gap-2 flex-wrap">
          <button className="border rounded px-4 py-2">Log Sleep</button>
          <button className="border rounded px-4 py-2">Log Workout</button>
          <button className="border rounded px-4 py-2">Log Meal</button>
        </div>
      </section>

      {/* Progress & Streaks */}
      <section className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Your Progress</h2>
        <p>Streak: 3 days in a row 🔥</p>
        <div className="mt-2 h-3 w-full bg-gray-200 rounded">
          <div className="h-3 w-3/5 bg-emerald-500 rounded"></div>
        </div>
        <p className="text-sm text-gray-500 mt-1">Goal: 5-day streak</p>
      </section>
    </main>
  );
}
