import { ArrowDown } from "lucide-react";

const Assessments = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <h1 className="text-xl font-semibold text-gray-900">
          Assessment History
        </h1>
        <button className="px-4 py-2 bg-[#327276] text-white rounded-lg text-sm font-medium hover:bg-[#2a6165] transition-colors">
          + Add Assessment
        </button>
      </div>

      {/* Assessment Cards */}
      <div className="space-y-4">
        {/* First Assessment Card - GAD-7 */}
        <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                Generalized Anxiety Disorder Assessment
              </h3>
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <p className="text-sm text-gray-500">
                  Standard 7-item anxiety screening tool
                </p>
                <span className="px-3 py-1 bg-blue-400 text-white rounded-full text-xs font-medium whitespace-nowrap">
                  GAD-7
                </span>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1 text-green-600">
                  <ArrowDown size={16} />
                  <span className="text-sm">Improved by 3 points</span>
                </div>
                <span className="text-sm text-gray-600">2024-01-20</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 lg:flex-col lg:items-end lg:gap-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-orange-500 text-white rounded-full text-xs font-medium whitespace-nowrap">
                  Moderate
                </span>
                <span className="text-base font-semibold text-gray-900">
                  12/21
                </span>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-green-200 text-gray-700 rounded-lg text-sm hover:bg-green-300 transition-colors whitespace-nowrap">
                  View Summary
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300 transition-colors whitespace-nowrap">
                  Assessment Report
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Second Assessment Card - PHQ-9 */}
        <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                Patient Health Questionnaire
              </h3>
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <p className="text-sm text-gray-500">
                  Depression screening and severity assessment
                </p>
                <span className="px-3 py-1 bg-blue-400 text-white rounded-full text-xs font-medium whitespace-nowrap">
                  PHQ-9
                </span>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm text-gray-500">Not Yet Started</span>
                <span className="text-sm text-gray-600">2024-01-20</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 lg:flex-col lg:items-end lg:gap-3">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold text-gray-900">
                  0/21
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessments;
