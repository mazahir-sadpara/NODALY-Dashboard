import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  Heart,
  Zap,
  Smile,
  Meh,
  CloudRain,
  Frown,
  Flame,
  Angry,
} from "lucide-react";

const MobileAppActivity = () => {
  const moodData = [
    { day: "Mon", mood: 5 },
    { day: "Tue", mood: 3 },
    { day: "Wed", mood: 9 },
    { day: "Thu", mood: 5 },
    { day: "Fri", mood: 6 },
    { day: "Sat", mood: 9 },
    { day: "Sun", mood: 7 },
  ];

  const emotions = [
    { label: "Love", icon: Heart, color: "#ef4444" },
    { label: "Excited", icon: Zap, color: "#fb923c" },
    { label: "Happy", icon: Smile, color: "#facc15" },
    { label: "Neutral", icon: Meh, color: "#9ca3af" },
    { label: "Fear", icon: CloudRain, color: "#8b5cf6" },
    { label: "Sad", icon: Frown, color: "#3b82f6" },
    { label: "Shame", icon: Flame, color: "#92400e" },
    { label: "Disgust", icon: Angry, color: "#22c55e" },
    { label: "Anger", icon: Angry, color: "#ef4444" },
  ];

  return (
    <div className="space-y-6">
      {/* Activity Cards */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-200 space-y-4 sm:space-y-6">
        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Mobile App Activity</h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-xl bg-blue-50">
            <p className="text-xl font-semibold text-blue-600">127</p>
            <p className="text-sm text-gray-600">Journeys Completed</p>
          </div>

          <div className="p-4 rounded-xl bg-purple-50">
            <p className="text-xl font-semibold text-purple-600">43</p>
            <p className="text-sm text-gray-600">Exercises Completed</p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50">
            <p className="text-xl font-semibold text-emerald-600">18</p>
            <p className="text-sm text-gray-600">Meditations Completed</p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50">
            <p className="text-xl font-semibold text-amber-600">78%</p>
            <p className="text-sm text-gray-600">Weekly Goals</p>
          </div>
        </div>
      </div>

      {/* MOOD + PROGRESS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 space-y-4 sm:space-y-6">
          {/* Top Controls */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {/* Current Mood */}
            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-2">
              <div>
                <p className="text-xs text-gray-400">Current Mood</p>
                <p className="text-sm font-semibold text-gray-800">Exhausted</p>
              </div>

              {/* mood face */}
              <div className="w-7 h-7 flex items-center justify-center rounded-full border text-gray-500">
                ××
              </div>
            </div>

            {/* Buttons */}
            <button className="border border-gray-200 rounded-xl px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm text-gray-700 hover:bg-gray-50">
              <span className="hidden sm:inline">Peers →</span>
              <span className="sm:hidden">Peers</span>
            </button>

            <button className="border border-gray-200 rounded-xl px-3 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm text-gray-700 hover:bg-gray-50">
              <span className="hidden sm:inline">Behavioral Questions →</span>
              <span className="sm:hidden">Questions</span>
            </button>
          </div>

          {/* Mood Logs */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-900">Mood Logs</h3>
              <div className="text-sm text-gray-500 border rounded-lg px-3 py-1">
                This Week
              </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={moodData}>
                <CartesianGrid stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 10]}
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: "Mood Scale",
                    angle: -90,
                    position: "insideLeft",
                    style: { fontSize: 18, fill: "#6b7280" },
                  }}
                />

                <Tooltip />

                {/* Gradient line like design */}
                <defs>
                  <linearGradient id="moodGradient">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="25%" stopColor="#facc15" />
                    <stop offset="50%" stopColor="#ef4444" />
                    <stop offset="75%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#22c55e" />
                  </linearGradient>
                </defs>

                <Line
                  type="monotone"
                  dataKey="mood"
                  stroke="url(#moodGradient)"
                  strokeWidth={2}
                  dot={(props) => {
                    const colors = [
                      "#8b5cf6",
                      "#facc15",
                      "#ef4444",
                      "#8b5cf6",
                      "#3b82f6",
                      "#ef4444",
                      "#22c55e",
                    ];
                    return (
                      <circle
                        cx={props.cx}
                        cy={props.cy}
                        r={5}
                        fill={colors[props.index]}
                      />
                    );
                  }}
                />
              </LineChart>
            </ResponsiveContainer>

            {/* Emotion Legend */}
            <div className="flex flex-wrap justify-center sm:justify-between gap-2 sm:gap-0 pt-4">
              {emotions.map((emotion, index) => {
                const Icon = emotion.icon;

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-1 text-gray-500 cursor-pointer"
                  >
                    <div
                      className="w-8 h-8 flex items-center justify-center rounded-full border"
                      style={{ borderColor: emotion.color }}
                    >
                      <Icon size={16} style={{ color: emotion.color }} />
                    </div>

                    <span className="text-xs">{emotion.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — PROGRESS REPORT */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 sm:space-y-6">
          <div className="flex justify-between">
            <h3 className="font-semibold text-gray-900">Progress Report</h3>
            <span className="text-sm text-gray-500">This Week</span>
          </div>

          {/* Mood Tags */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Mood Tags</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs rounded bg-gray-100">
                Sad: 2 times
              </span>
              <span className="px-3 py-1 text-xs rounded bg-gray-100">
                Happy: 1 time
              </span>
              <span className="px-3 py-1 text-xs rounded bg-gray-100">
                Angry: 1 time
              </span>
              <span className="px-3 py-1 text-xs rounded bg-gray-100">
                Anxious: 1 time
              </span>
            </div>
          </div>

          {/* Insights */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Insights</p>
            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-4">
              <li>
                You logged your mood as Sad in the morning and Anxious in
                afternoon.
              </li>
              <li>Stress peaked around 3PM coinciding with a work deadline.</li>
              <li>You completed a 10-minute meditation in the evening.</li>
            </ul>
          </div>

          {/* Suggestions */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Suggestions
            </p>
            <p className="text-sm text-gray-600">
              <b>For Sadness:</b> Try journaling or connect with a loved one.
            </p>
            <p className="text-sm text-gray-600">
              <b>For Anxiety:</b> Practice grounding techniques like 5-4-3-2-1.
            </p>
          </div>
        </div>
      </div>

      {/* Assessments Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 space-y-4 sm:space-y-6">
        {/* Top Row (Filter Tabs + Search) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-0">
          {/* Inner Tabs */}
          <div className="flex bg-gray-100 rounded-lg p-1 text-xs sm:text-sm">
            <button className="px-3 sm:px-5 py-2 rounded-md bg-white shadow-sm font-medium text-gray-800">
              Assessments
            </button>
            <button className="px-3 sm:px-5 py-2 rounded-md text-gray-500 hover:text-gray-700">
              Exercises
            </button>
            <button className="px-3 sm:px-5 py-2 rounded-md text-gray-500 hover:text-gray-700">
              Meditations
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search here..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
              <search />
            </span>
          </div>
        </div>

        {/* Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="border border-gray-200 rounded-xl p-4 space-y-4"
            >
              <div>
                <h4 className="text-sm font-medium text-gray-800">
                  Intake, Baseline, and Risk Assessments
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  Valid Till: 12 August, 2025
                </p>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full w-1/2"></div>
                </div>
                <div className="flex justify-end mt-1 text-xs text-gray-500">
                  50%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileAppActivity;

