import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  FileText,
  Smartphone,
  ClipboardList,
  BarChart3,
  HeartPulse,
  Folder,
  Mail,
  Phone,
  Calendar,
  Stethoscope,
  Activity,
} from "lucide-react";

import CaseSummary from "../../components/clientDetail/CaseSummary";
import MobileAppActivity from "../../components/clientDetail/MobileAppActivity";
import SessionNotes from "../../components/clientDetail/SessionNotes";
import AssessmentsTab from "../../components/clientDetail/AssessmentsTab";
import Diagnoses from "../../components/clientDetail/Diagnoses";
import TreatmentPlans from "../../components/clientDetail/TreatmentPlans";

const ClientDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("mobileApp");


  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 lg:p-6 space-y-6 lg:space-y-8">
      {/* ================= HEADER ================= */}
      <div className="space-y-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Sarah Johnson</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {/* Profile Card */}
          <div className="md:col-span-2 bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold text-lg">
                SJ
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-semibold text-gray-900">Sarah Johnson</h2>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Client ID: {id} · Joined 2023-10-01
                  <span className="text-xs px-3 py-1 ml-2 rounded-full bg-emerald-100 text-emerald-600 font-medium">
                    Active
                  </span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 mt-6 text-sm text-gray-600">
              <div className="space-y-3">
                <h4 className="font-medium text-gray-700">
                  Contact Information
                </h4>
                <p className="flex items-center gap-2">
                  <Mail size={16} /> sarah@email.com
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} /> (555) 123-4567
                </p>
                <p className="flex items-center gap-2">
                  <Calendar size={16} /> 1988-05-15
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium text-gray-700">
                  Clinical Information
                </h4>
                <p className="flex items-center gap-2">
                  <Stethoscope size={16} /> Generalized Anxiety Disorder
                </p>
                <p className="flex items-center gap-2">
                  <Activity size={16} /> 12 Sessions
                </p>
                <p className="flex items-center gap-2">
                  <Calendar size={16} /> Last Session: 2024-01-15
                </p>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="space-y-4 lg:space-y-6">
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-4">Quick Stats</h3>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Sessions</span>
                <span className="font-medium text-gray-900">12</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-gray-500">Next Session</span>
                <span className="font-medium text-gray-900">2024-01-22</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-3">
                Treatment Tags
              </h3>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 text-xs font-medium">
                  anxiety
                </span>
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 text-xs font-medium">
                  CBT
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= NAVIGATION ================= */}
      <div className="bg-white px-3 sm:px-6 h-auto sm:h-14 flex items-center gap-2 sm:gap-4 lg:gap-8 text-xs sm:text-sm text-gray-500 overflow-x-auto">
        <button
          onClick={() => setActiveTab("caseSummary")}
          className={`flex items-center gap-1 sm:gap-2 whitespace-nowrap py-2 sm:py-0 transition-colors ${
            activeTab === "caseSummary"
              ? "text-[#327276] border-b-2 border-[#327276] h-full"
              : "hover:text-gray-800"
          }`}
        >
          <FileText size={14} className="sm:w-4 sm:h-4" />{" "}
          <span className="hidden sm:inline">Case Summary</span>
          <span className="sm:hidden">Case</span>
        </button>
        <button
          onClick={() => setActiveTab("mobileApp")}
          className={`flex items-center gap-1 sm:gap-2 whitespace-nowrap py-2 sm:py-0 transition-colors ${
            activeTab === "mobileApp"
              ? "text-[#327276] border-b-2 border-[#327276] h-full"
              : "hover:text-gray-800"
          }`}
        >
          <Smartphone size={14} className="sm:w-4 sm:h-4" />{" "}
          <span className="hidden sm:inline">Mobile App Activity</span>
          <span className="sm:hidden">App</span>
        </button>
        <button
          onClick={() => setActiveTab("sessionNotes")}
          className={`flex items-center gap-1 sm:gap-2 whitespace-nowrap py-2 sm:py-0 transition-colors ${
            activeTab === "sessionNotes"
              ? "text-[#327276] border-b-2 border-[#327276] h-full"
              : "hover:text-gray-800"
          }`}
        >
          <ClipboardList size={14} className="sm:w-4 sm:h-4" />{" "}
          <span className="hidden sm:inline">Session Notes</span>
          <span className="sm:hidden">Notes</span>
        </button>
        <button
          onClick={() => setActiveTab("assessments")}
          className={`flex items-center gap-1 sm:gap-2 whitespace-nowrap py-2 sm:py-0 transition-colors ${
            activeTab === "assessments"
              ? "text-[#327276] border-b-2 border-[#327276] h-full"
              : "hover:text-gray-800"
          }`}
        >
          <BarChart3 size={14} className="sm:w-4 sm:h-4" />{" "}
          <span className="hidden sm:inline">Assessments</span>
          <span className="sm:hidden">Assess</span>
        </button>
        <button
          onClick={() => setActiveTab("diagnoses")}
          className={`flex items-center gap-1 sm:gap-2 whitespace-nowrap py-2 sm:py-0 transition-colors ${
            activeTab === "diagnoses"
              ? "text-[#327276] border-b-2 border-[#327276] h-full"
              : "hover:text-gray-800"
          }`}
        >
          <HeartPulse size={14} className="sm:w-4 sm:h-4" />{" "}
          <span className="hidden sm:inline">Diagnoses</span>
          <span className="sm:hidden">Diag</span>
        </button>
        <button
          onClick={() => setActiveTab("treatmentPlans")}
          className={`flex items-center gap-1 sm:gap-2 whitespace-nowrap py-2 sm:py-0 transition-colors ${
            activeTab === "treatmentPlans"
              ? "text-[#327276] border-b-2 border-[#327276] h-full"
              : "hover:text-gray-800"
          }`}
        >
          <Folder size={14} className="sm:w-4 sm:h-4" />{" "}
          <span className="hidden sm:inline">Treatment Plans</span>
          <span className="sm:hidden">Plans</span>
        </button>
      </div>

      {/* ================= TAB CONTENT ================= */}
      <div>
        {activeTab === "caseSummary" && <CaseSummary clientId={id} />}
        {activeTab === "mobileApp" && <MobileAppActivity />}
        {activeTab === "sessionNotes" && <SessionNotes />}
        {activeTab === "assessments" && <AssessmentsTab />}
        {activeTab === "diagnoses" && <Diagnoses />}
        {activeTab === "treatmentPlans" && <TreatmentPlans />}
      </div>
    </div>
  );
};

export default ClientDetail;
