import { Calendar, ChevronDown, Pencil, MoreVertical, Plus } from "lucide-react";

const TreatmentPlans = () => {
  const plan = {
    id: 1,
    name: "Anxiety Management Plan",
    startDate: "2024-01-10",
    reviewDate: "2024-02-10",
    status: "active",
    stability: "Stable",
    objectives: [
      {
        id: 1,
        title: "Reduce anxiety symptoms by 50% within 8 weeks",
        target: "8 weeks",
        status: "Not Started",
        progress: 65,
        objectiveDescription: "Objective 1: Client presents with generalized anxiety disorder with comorbid mild depression. Reports persistent worry, sleep disturbances, and social avoidance behaviors that significantly impact daily functioning and work performance.",
        interventionDescription: "Intervention: Client presents with generalized anxiety disorder with comorbid mild depression. Reports persistent worry, sleep disturbances, and social avoidance behaviors that significantly impact daily functioning and work performance.",
      },
      {
        id: 2,
        title: "Improve daily functioning and social engagement",
        target: "6 weeks",
        status: null,
        progress: 40,
        objectiveDescription: "Objective 1: Client presents with generalized anxiety disorder with comorbid mild depression. Reports persistent worry, sleep disturbances, and social avoidance behaviors that significantly impact daily functioning and work performance.",
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Treatment Plans</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#42979C] text-white rounded-lg text-sm font-medium hover:bg-[#327276] transition-colors">
          <Plus size={18} />
          <span>Add Treatment Plan</span>
        </button>
      </div>

      {/* Treatment Plan Card */}
      <div className="bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-200">
        {/* Plan Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                {plan.name}
              </h2>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  {plan.status}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-gray-700">
                  {plan.stability}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-500" />
                <span>Started: {plan.startDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-500" />
                <span>Review: {plan.reviewDate}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <ChevronDown size={18} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <Pencil size={18} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <MoreVertical size={18} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Objectives */}
        <div className="space-y-4 mt-6">
          {plan.objectives.map((objective) => (
            <div
              key={objective.id}
              className="bg-white rounded-xl p-5 border border-gray-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    {objective.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <span>Target: {objective.target}</span>
                    {objective.status && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        {objective.status}
                      </span>
                    )}
                    <div className="flex items-center gap-2">
                      <span>Progress:</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 sm:w-40 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full transition-all"
                            style={{ width: `${objective.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {objective.progress}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {objective.objectiveDescription}
                </p>
                {objective.interventionDescription && (
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {objective.interventionDescription}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button className="px-4 py-2 border-2 border-[#42979C] text-[#42979C] rounded-lg text-sm font-medium hover:bg-[#42979C] hover:text-white transition-colors">
                  Update Summary
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Treatment Progress Section */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Live Treatment Progress.
        </h2>
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          <p className="text-sm text-gray-600 leading-relaxed">
            Client presents with generalized anxiety disorder with comorbid mild depression. Reports persistent worry, sleep disturbances, and social avoidance behaviors that significantly impact daily functioning and work performance.
          </p>
        </div>
      </div>

      {/* Summary Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Summary</h2>
          <button className="px-4 py-2 bg-[#42979C] text-white rounded-lg text-sm font-medium hover:bg-[#327276] transition-colors">
            History
          </button>
        </div>
        <p className="text-sm text-gray-600">Expire on: 11 jan 2025</p>
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
          <p className="text-sm text-gray-600 leading-relaxed">
            Client presents with generalized anxiety disorder with comorbid mild depression. Reports persistent worry, sleep disturbances, and social avoidance behaviors that significantly impact daily functioning and work performance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TreatmentPlans;

