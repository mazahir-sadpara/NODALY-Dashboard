import React from 'react';
import { Award, FileText, Clock } from 'lucide-react';

const ProfessionalTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      {/* Left Column: Credentials and Biography */}
      <div className="md:col-span-2 space-y-6">
        
        {/* Professional Credentials Section */}
        <div className="bg-[#F0F7FF] rounded-xl p-6 border border-blue-50">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-gray-900 text-lg">Professional Credentials</h3>
          </div>
          
          <div className="space-y-3">
            <div className="bg-white border border-blue-100 rounded-lg p-4 shadow-sm">
              <p className="font-medium text-gray-700">Licensed Psychologist (PhD/PsyD)</p>
            </div>
            
            <div className="bg-white border border-blue-100 rounded-lg p-4 shadow-sm">
              <p className="font-bold text-gray-700">LMHC</p>
              <p className="text-sm text-blue-600">Licensed Mental Health Counselor</p>
            </div>
          </div>
        </div>

        {/* Professional Biography Section */}
        <div className="bg-[#F0F7FF] rounded-xl p-6 border border-blue-50">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-[#327276]" />
            <h3 className="font-bold text-gray-900 text-lg">Professional Biography</h3>
          </div>
          
          <div className="bg-white border border-blue-100 rounded-lg p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed">
              Licensed clinical psychologist with expertise in cognitive behavioral therapy and 
              trauma treatment. Passionate about helping individuals overcome anxiety, 
              depression, and life transitions through evidence-based therapeutic approaches.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Experience Summary */}
      <div className="md:col-span-1">
        <div className="bg-[#F0FDF4] rounded-xl p-8 border border-green-50 flex flex-col  justify-center text-center h-[150px] ">
          <div className="flex items-center gap-2 mb-2 self-start">
            <Clock className="w-5 h-5 text-green-600" />
            <h3 className="font-bold text-gray-900 text-lg">Experience</h3>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-6xl font-black text-green-800 mb-2">8</span>
            <span className="text-green-700 font-semibold text-lg">Years of Practice</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTab;