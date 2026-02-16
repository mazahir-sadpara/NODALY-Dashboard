import { Search, CheckCircle, Clock } from "lucide-react";

const AssessmentsTab = () => {
  const assessments = [
    {
      id: 1,
      name: "PHQ-9 Depression Assessment",
      status: "Completed",
      date: "2024-01-10",
      score: "12/27",
    },
    {
      id: 2,
      name: "GAD-7 Anxiety Assessment",
      status: "Completed",
      date: "2024-01-10",
      score: "8/21",
    },
    {
      id: 3,
      name: "PCL-5 PTSD Assessment",
      status: "Pending",
      date: "2024-01-22",
      score: "-",
    },
    {
      id: 4,
      name: "Intake Assessment",
      status: "Completed",
      date: "2023-10-01",
      score: "N/A",
    },
  ];

  return (
    <div className="space-y-6">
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
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div>

        {/* Assessments List */}
        <div className="space-y-4">
          {assessments.map((assessment) => (
            <div
              key={assessment.id}
              className="border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-sm sm:text-base font-medium text-gray-800">
                      {assessment.name}
                    </h4>
                    {assessment.status === "Completed" ? (
                      <CheckCircle size={18} className="text-green-500" />
                    ) : (
                      <Clock size={18} className="text-amber-500" />
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                    <span>Date: {assessment.date}</span>
                    <span>Score: {assessment.score}</span>
                    <span
                      className={`px-2 py-1 rounded-full ${
                        assessment.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {assessment.status}
                    </span>
                  </div>
                </div>
                <button className="px-4 py-2 text-sm bg-[#327276] text-white rounded-lg">
                  {assessment.status === "Completed" ? "View Results" : "Take Assessment"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssessmentsTab;

