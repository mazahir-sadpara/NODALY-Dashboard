import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MoreHorizontal,
  Phone,
  Mail,
  MapPin,
  Trash2,
} from "lucide-react";
import ClientsTab from "../../components/tabs/ClientsTab.jsx";
import doctorImg from "../../assets/staff_Details/doctor.jpg";

import oneImg from "../../assets/staff_Details/one.svg";
import twoImg from "../../assets/staff_Details/two.svg";
import threeImg from "../../assets/staff_Details/three.svg";
import ProfessionalTab from "../../components/tabs/ProfessionalTab.jsx";
import SpecialitiesTab from "../../components/tabs/SpecialitiesTab.jsx";
import SupervisorTab from "../../components/tabs/SupervisorTab.jsx";

const StaffDetail = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-4">
      {/* ================= TOP BAR ================= */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard/users")}
            className="border rounded-lg p-2 bg-white border-gray-700"
          >
            <ArrowLeft size={16} />
          </button>
          <h1 className="font-poppins font-semibold text-2xl leading-7 align-middle">
            Staff Detail
          </h1>
        </div>

        <button className="bg-white text-[#42979C] border border-[#42979C] px-4 py-2 rounded-lg text-sm">
          Assign Supervisor
        </button>
      </div>

      {/* ================= HEADER CARD ================= */}
      <div className="bg-white rounded-xl p-5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-teal-500 text-white flex items-center justify-center  font-poppins font-bold text-2xl leading-8 align-middle">
            DS
          </div>

          <div>
            <h2 className="text-xl font-semibold">Dr. Sarah Smith</h2>
            <p className="text-sm text-teal-600">PhD/PsyD, LMHC</p>

            <div className="flex items-center gap-3 mt-2">
              <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                Verified Professional
              </span>
              <span className="text-sm text-gray-500">8 years experience</span>
            </div>
          </div>
        </div>

        <button className="border rounded-lg p-2">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* ================= TABS ================= */}
      <div className="bg-white rounded-xl px-6">
        <div className="flex gap-8 text-sm">
          {[
            { id: "overview", label: "Overview" },
            { id: "professional", label: "Professional Info" },
            { id: "specialities", label: "Specialties & Methods" },
            { id: "supervisor", label: "Supervisor Info" },
            { id: "clients", label: "Clients" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 border-b-2 transition
                ${
                  activeTab === tab.id
                    ? "border-[#42979C] text-[#42979C] font-medium"
                    : "border-transparent text-gray-500"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-3 gap-4">
          {/* ===== LEFT SIDE ===== */}
          <div className="col-span-2 space-y-4">
            {/* Personal Info */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-medium mb-4">Personal Information</h3>

              <div className="grid grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-gray-500">Full Name</p>
                  <p className="font-medium">Dr. Sarah Smith</p>
                </div>

                <div>
                  <p className="text-gray-500">Email Address</p>
                  <p className="font-medium">sarah.smith@example.com</p>
                </div>
              </div>
            </div>

            {/* Professional Bio */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-medium mb-4">Professional Bio</h3>
              <p className="text-sm text-gray-600">
                Licensed clinical psychologist with expertise in cognitive
                behavioral therapy and trauma treatment. Passionate about
                helping individuals overcome anxiety, depression, and life
                transitions through evidence-based therapeutic approaches.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#EFF6FF] flex items-center gap-2 rounded-xl p-4">
                <div>
                  <img src={oneImg} alt="" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Experience</p>
                  <p className="text-xl font-semibold">8 Years</p>
                </div>
              </div>

              <div className="bg-[#F0FDF4] flex items-center gap-2 rounded-xl p-4">
                <div>
                  <img src={twoImg} alt="" />
                </div>
                <div>
                  <p className="text-sm text-[#16A34A]">Specialties</p>
                  <p className="text-xl font-semibold text-[#14532D]">5</p>
                </div>
              </div>

              <div className="bg-[#FAF5FF] flex items-center gap-2 rounded-xl p-4">
                <div>
                  <img src={threeImg} alt="" />
                </div>
                <div>
                  <p className="text-sm text-[#9333EA]">Languages</p>
                  <p className="text-xl text-[#581C87] font-semibold">2</p>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-2 gap-4">
              {/* Specializations */}
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-medium mb-4">Primary Specializations</h3>

                <div className="flex gap-2 flex-nowrap">
                  <span className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                    Anxiety
                  </span>
                  <span className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                    Depression
                  </span>
                  <span className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                    Trauma
                  </span>
                </div>
              </div>

              {/* Assigned Therapist */}
              <div className="bg-white rounded-xl p-5">
                <h3 className="font-medium mb-4">Assigned Therapist</h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div />
                    <img
                      className="w-10 h-10 rounded-full"
                      src={doctorImg}
                      alt=""
                    />
                    <div>
                      <p className="text-sm font-medium">Dr. Michael Johnson</p>
                      <p className="text-xs text-gray-500">
                        Licensed Clinical Psychologist
                      </p>
                    </div>
                  </div>

                  <Trash2 size={16} className="text-red-500 cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

          {/* ===== RIGHT SIDE ===== */}
          <div className="space-y-4">
            {/* Contact */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-medium mb-4">Contact Info</h3>

              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Phone size={14} /> (555) 123-4567
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={14} /> (555) 987-6543
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={14} />
                  123 Wellness Center Drive, Springfield, IL 62701
                </div>
              </div>
            </div>

            {/* License */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-medium mb-3">License Number</h3>
              <p className="text-sm font-medium">123 456 78986</p>
            </div>

            {/* Languages */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="font-medium mb-3">Languages</h3>

              <div className="flex gap-2">
                <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                  English
                </span>
                <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                  Spanish
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {activeTab === "professional" && <ProfessionalTab/>}

{activeTab === "specialities" && <SpecialitiesTab />}

{activeTab === "supervisor" && <SupervisorTab/>}

{activeTab === "clients" && <ClientsTab />}

    </div>
  );
};

export default StaffDetail;
