import { Eye, Copy, MoreHorizontal, Pencil } from "lucide-react";

const SessionNotes = () => {
  const sessions = [
    {
      id: 1,
      title: "Cognitive restructuring & sleep plan",
      date: "2024-01-15",
      format: "SOAP",
      description: "Client showed significant improvement in anxiety management. Discussed coping strategies and completed thought record exercises. Client reported using breathing technique",
      tags: ["CBT", "anxiety", "progress"],
      actions: ["view", "copy", "more"],
    },
    {
      id: 2,
      title: "Individual Therapy Session",
      date: "2024-01-15",
      format: "Progress",
      description: "Reviewed homework completion and practice of mindfulness exercises. Client demonstrated good understanding of cognitive restructuring techniques. Planning to introduce",
      tags: ["CBT", "anxiety", "progress"],
      actions: ["view", "copy", "more"],
    },
    {
      id: 3,
      title: "Individual Therapy",
      date: "2024-01-15",
      format: "DAP",
      description: "Focused on identifying triggers for anxiety episodes. Client able to recognize early warning signs. Discussed workplace stress management and boundary setting strategies.",
      tags: ["CBT", "anxiety", "progress"],
      actions: ["view", "copy", "more"],
    },
    {
      id: 4,
      title: "Assessment Follow-up",
      date: "2024-01-12",
      format: "SOAP",
      description: "Administered GAD-7 assessment. Score decreased from 15 to 12, indicating moderate improvement. Client expressed increased confidence in managing daily anxiety.",
      tags: ["CBT", "anxiety", "progress"],
      actions: ["view", "edit", "more"],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Next session</h2>
          <span className="text-sm text-gray-600">2024-01-22</span>
        </div>

        {/* Session Cards */}
        <div className="space-y-4">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="border border-gray-200 rounded-xl p-4 sm:p-6 space-y-3"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 space-y-3">
                  {/* Title and Date */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-900 mb-1">
                        {session.title}
                      </h3>
                      <p className="text-sm text-gray-600">{session.date}</p>
                    </div>
                  </div>

                  {/* Format Tag */}
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-medium">
                      {session.format}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {session.description}
                  </p>

                  {/* Keyword Tags */}
                  <div className="flex flex-wrap gap-2">
                    {session.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Icons */}
                <div className="flex items-start gap-2">
                  <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                    <Eye size={18} className="text-gray-600" />
                  </button>
                  {session.actions.includes("edit") ? (
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                      <Pencil size={18} className="text-gray-600" />
                    </button>
                  ) : (
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                      <Copy size={18} className="text-gray-600" />
                    </button>
                  )}
                  <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreHorizontal size={18} className="text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SessionNotes;

