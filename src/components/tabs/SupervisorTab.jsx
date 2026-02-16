import React, { useState } from 'react';
import doctorImg from "../../assets/staff_Details/doctor.jpg";
import { 
  Mail, 
  MapPin, 
  Users, 
  Award, 
  GraduationCap, 
  BarChart3, 
  Brain,
  ChevronRight,
  ChevronDown,
  Check
} from 'lucide-react';

const SupervisorTab = () => {
  const [expandedItems, setExpandedItems] = useState({
    collaborative: true,
    skillDevelopment: false,
    ethicalDecision: false,
    theoryPractice: false,
    feedbackGoal: false
  });

  const toggleItem = (item) => {
    setExpandedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const supervisionApproachItems = [
    {
      id: 'collaborative',
      title: 'Collaborative and supportive approach',
      content: 'Creates a safe, non-judgmental environment where supervisees feel comfortable discussing challenges and mistakes. Encourages open dialogue and mutual respect in the supervisory relationship. Values supervisee input and perspectives while providing guidance and expertise. Promotes shared decision-making in treatment planning and case conceptualization. Fosters a partnership model rather than hierarchical supervision structure.'
    },
    { id: 'skillDevelopment', title: 'Focus on skill development and clinical reasoning', content: '...' },
    { id: 'ethicalDecision', title: 'Emphasis on ethical decision-making', content: '...' },
    { id: 'theoryPractice', title: 'Integration of theory and practice', content: '...' },
    { id: 'feedbackGoal', title: 'Regular feedback and goal setting', content: '...' }
  ];

  return (
    <div className="p-8 bg-gray-50/30 min-h-screen font-sans">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-500 text-sm">Assign and track learning resources</p>
      </div>

      {/* Main Grid Layout - Adjusted for Column Spans */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Column (Profile & Contact) - Span 3 */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl py-8 px-4 shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <img className='w-24 h-24 rounded-full mb-4 object-cover border-2 border-white shadow-md' src={doctorImg} alt="Dr. Michael Johnson" />
            <h2 className="text-xl font-bold text-gray-800">Dr. Michael Johnson</h2>
            <p className="text-sm font-medium text-slate-600 mb-4">Licensed Clinical Psychologist</p>
            
            <div className="flex items-center gap-3 text-xs text-gray-500 border-t pt-4 w-full justify-center">
              <div className="text-center">
                <span className="block font-semibold text-gray-800">15 years</span> experience
              </div>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <div className="text-center">
                <span className="block font-semibold text-gray-800">3/3 current</span> supervisees
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-xl p-5 border border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-blue-600">
              <Users className="w-4 h-4" />
              <h3 className="font-bold text-sm text-gray-800">Contact Information</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>dr.johnson@mentalhealth.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>Suite 402, Professional Building</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column (Credentials & Approach) - Span 5 */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          {/* Credentials - Orange Icon */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-orange-400" />
              <h3 className="font-bold text-gray-800">Credentials & Certifications</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Ph.D. in Clinical Psychology', 'Licensed Psychologist', 'ABPP Board Certified'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-[#e6f6f1] text-[#2d7a64] rounded-full text-xs font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Education - Blue Icon, Blue Dots */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-blue-500" />
              <h3 className="font-bold text-gray-800">Education</h3>
            </div>
            <ul className="space-y-3 text-sm text-gray-700">
              {[
                'Ph.D. Clinical Psychology, University of California, Berkeley (2009)',
                'M.A. Clinical Psychology, University of California, Berkeley (2006)',
                'B.A. Psychology, Stanford University (2004)'
              ].map((edu, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></span>
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Supervision Approach - Orange Icon */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-orange-400" />
              <h3 className="font-bold text-gray-800">Supervision Approach</h3>
            </div>
            <div className="space-y-3">
              {supervisionApproachItems.map((item) => (
                <div key={item.id} className="border border-gray-100 rounded-lg">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <div className="flex items-center gap-2">
                      <ChevronRight className={`w-4 h-4 text-orange-400 transition-transform ${expandedItems[item.id] ? 'rotate-90' : ''}`} />
                      <span className="text-sm font-semibold text-gray-700">{item.title}</span>
                    </div>
                  </button>
                  {expandedItems[item.id] && (
                    <div className="px-4 pb-4 mx-4 mb-4 bg-[#f4f6fa] rounded-lg">
                      <p className="text-sm text-gray-600 leading-relaxed p-4">{item.content}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Stats & Specialties) - Span 4 */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-[#eff6ff] rounded-xl p-6 border border-blue-50">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-blue-900">Supervision Statistics</h3>
            </div>
            <div className="flex justify-around items-center">
              <div className="text-center">
                <p className="text-4xl font-black text-blue-700">47</p>
                <p className="text-[10px] uppercase tracking-wider font-bold text-blue-500 mt-1">Total Supervisees Trained</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-black text-blue-700">3</p>
                <p className="text-[10px] uppercase tracking-wider font-bold text-blue-500 mt-1">Current Active Supervisees</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-gray-800">Clinical Specialties</h3>
            </div>
            <div className="grid grid-cols-1 gap-y-4">
              {[
                'Cognitive Behavioral Therapy (CBT)', 'Trauma-Informed Care',
                'Anxiety & Depression Treatment', 'Clinical Supervision',
                'Ethics & Professional Development'
              ].map((specialty, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-600">{specialty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SupervisorTab;