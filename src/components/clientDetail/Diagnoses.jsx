import { Plus } from "lucide-react";

const Diagnoses = () => {
  const diagnoses = [
    {
      id: 1,
      code: "F41.1",
      name: "Generalized Anxiety Disorder",
      date: "2024-01-05",
      severity: "Moderate",
    },
    {
      id: 2,
      name: "Adjustment Disorder with Anxiety",
      date: "2024-01-10",
      severity: "Mild",
    },
  ];

  const getSeverityColor = (severity) => {
    if (severity === "Moderate") {
      return "bg-yellow-100 text-yellow-700";
    } else if (severity === "Mild") {
      return "bg-green-100 text-green-600";
    }
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Diagnoses</h2>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border-2 border-teal-500 text-teal-500 rounded-lg hover:bg-teal-50 transition-colors">
              <Plus size={16} />
              <span>Add Diagnostic</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors">
              <Plus size={16} />
              <span>AI Diagnostic</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {diagnoses.map((diagnosis) => (
            <div
              key={diagnosis.id}
              className="bg-gray-50 rounded-xl p-4 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    {diagnosis.name}
                    {diagnosis.code && ` (${diagnosis.code})`}
                  </h3>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">
                      Date: {diagnosis.date}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(
                        diagnosis.severity
                      )}`}
                    >
                      {diagnosis.severity}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Diagnoses;

