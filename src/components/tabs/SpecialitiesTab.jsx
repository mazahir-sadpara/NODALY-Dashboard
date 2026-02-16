import React from 'react';
import { Heart } from 'lucide-react'; // Optional: Use Lucide for the heart icon

const SpecialitiesTab = () => {
  return (
    <div className="space-y-4 p-4">
      {/* ===== Professional Credentials ===== */}
      <div className="bg-[#EEF2FF] rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">
          Professional Credentials
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <p className="font-medium text-gray-900">
              Licensed Psychologist (PhD/PsyD)
            </p>
          </div>
          <div className="bg-white border border-blue-200 rounded-lg p-4">
            <p className="font-medium text-gray-900">LMHC</p>
            <p className="text-sm text-gray-500">
              Licensed Mental Health Counselor
            </p>
          </div>
        </div>
      </div>

      {/* ===== NEW: Therapeutic Modalities Section ===== */}
      <div className="bg-[#FAF5FF] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-purple-600" />
          <h3 className="font-bold text-gray-900">Therapeutic Modalities</h3>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="bg-white border border-purple-100 rounded-lg p-4 min-w-[200px] shadow-sm">
            <p className="text-gray-900">CBT (Cognitive Behavioral Therapy)</p>
          </div>
          <div className="bg-white border border-purple-100 rounded-lg p-4 min-w-[200px] shadow-sm">
            <p className="text-gray-900">EMDR (Eye Movement Desensitization & Reprocessing)</p>
          </div>
          <div className="bg-white border border-purple-100 rounded-lg p-4 min-w-[200px] shadow-sm">
            <p className="text-gray-900">Mindfulness-Based Therapy</p>
          </div>
        </div>
      </div>

      {/* ===== Clinical Specialties & Populations Grid ===== */}
      <div className="grid grid-cols-2 gap-4">
        {/* Clinical Specialties */}
        <div className="bg-[#ECFDF5] rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Clinical Specialties
          </h3>
          <div className="flex flex-wrap gap-2">
            {['Anxiety', 'Depression', 'Trauma / PTSD', 'Relationship Issues', 'Workplace Stress'].map((item) => (
              <span key={item} className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Populations Served */}
        <div className="bg-[#FFF7ED] rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Populations Served
          </h3>
          <div className="flex flex-wrap gap-2">
            {['Adults', 'Young Adults (18–25)', 'LGBTQIA+'].map((item) => (
              <span key={item} className="px-3 py-1 text-sm bg-orange-100 text-orange-700 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ===== NEW: Languages Offered Section ===== */}
      <div className="bg-[#ECFEFF] rounded-xl p-6">
        <h3 className="font-bold text-gray-900 mb-4">Languages Offered</h3>
        <div className="flex gap-2">
          <span className="px-4 py-1.5 text-sm bg-[#CFFAFE] text-[#0891B2] rounded-full font-medium">
            English
          </span>
          <span className="px-4 py-1.5 text-sm bg-[#CFFAFE] text-[#0891B2] rounded-full font-medium">
            Spanish
          </span>
        </div>
      </div>
    </div>
  );
};

export default SpecialitiesTab;