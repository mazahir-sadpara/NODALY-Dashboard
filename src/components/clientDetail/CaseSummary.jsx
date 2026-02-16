const CaseSummary = ({ clientId }) => {
  return (
    <div className="space-y-6">
      {/* Comprehensive Case Summary Section */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Comprehensive Case Summary
        </h2>
        
        <div className="space-y-4 text-sm text-gray-600">
          <div>
            <h4 className="font-medium text-gray-700 mb-2">
              Presenting Concerns
            </h4>
            <p>
              Client presents with generalized anxiety disorder with comorbid mild depression. 
              Reports persistent worry, sleep disturbances, and social avoidance behaviors that 
              significantly impact daily functioning and work performance.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">
              Treatment History
            </h4>
            <p>
              Client previously received counseling services 2 years ago with limited success. 
              No psychiatric hospitalizations. Currently engaged in weekly individual therapy 
              sessions using CBT approach with good therapeutic alliance.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">
              Current Progress
            </h4>
            <p>
              Client demonstrates significant improvement in anxiety management techniques. 
              Reporting increased use of coping strategies and improved sleep patterns. Continue 
              focus on exposure therapy and cognitive restructuring.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">
              Recommendations
            </h4>
            <p>
              Continue weekly therapy sessions. Consider psychiatric consultation for medication 
              evaluation if progress plateaus. Encourage continued use of mobile app for 
              self-monitoring and skill practice.
            </p>
          </div>
        </div>
      </div>

      {/* Current Severity Assessment Section */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Current Severity Assessment
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
          {/* Left Column - Assessments */}
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-gray-700 mb-3 text-sm">
                GAD-7 Assessment
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>Latest Score: 2024-01-20</p>
                <p>
                  Severity: <span className="text-red-600 font-medium">Moderate</span>
                </p>
                <p>Score: 12/21</p>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-3 text-sm">
                PHQ-9 Assessment
              </h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>Latest Score: 2024-01-15</p>
                <p>
                  Severity: <span className="text-orange-600 font-medium">Mild</span>
                </p>
                <p>Score: 8/27</p>
              </div>
            </div>
          </div>

          {/* Right Column - Risk Assessment */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3 text-sm">
              Risk Assessment
            </h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                Suicide Risk: <span className="text-green-600 font-medium">Low</span>
              </p>
              <p>
                Self-Harm Risk: <span className="text-green-600 font-medium">Low</span>
              </p>
              <p>
                Crisis Level: <span className="text-orange-600 font-medium">Moderate</span>
              </p>
              <p>
                Treatment Response: <span className="text-green-600 font-medium">Good</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseSummary;
