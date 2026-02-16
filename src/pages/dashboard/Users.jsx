import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Eye, MoreHorizontal, Check, X } from "lucide-react";
import AssignSupervisorModal from "../../components/AssignSupervisorModal.jsx";

import downArrow from "../../../src/assets/users_page_icons/Down-Arrow.svg";

import supervisorIcon from "../../assets/users_page_icons/Supervisor.svg";
import therapistIcon from "../../assets/users_page_icons/therapist.svg";
import editIcon from "../../assets/users_page_icons/Edit.svg";
import viewIcon from "../../assets/users_page_icons/View.svg";
import inactiveIcon from "../../assets/users_page_icons/Inactive.svg";

const users = [
  {
    name: "Jay Hodgkinson",
    license: "LICV-784199",
    specialities: ["Anxiety"],
    status: "Active",
    experience: "4 years",
    clients: 12,
  },
  {
    name: "Muhammad Irfan",
    license: "LEPT-67312C",
    specialities: ["CBT"],
    status: "Inactive",
    experience: "2 years",
    clients: 8,
  },
  {
    name: "Sarah Williams",
    license: "LEPT-989833",
    specialities: ["Trauma"],
    status: "Pending",
    experience: "5 years",
    clients: 32,
  },
  {
    name: "Alice Johnson",
    license: "LEPT-123456",
    specialities: ["Anxiety"],
    status: "Active",
    experience: "3 years",
    clients: 15,
  },
  {
    name: "Bob Smith",
    license: "LEPT-654321",
    specialities: ["Depression"],
    status: "Inactive",
    experience: "6 years",
    clients: 22,
  },
  {
    name: "Liam Brown",
    license: "LEPT-321654",
    specialities: ["CBT"],
    status: "Active",
    experience: "1 year",
    clients: 7,
  },
  {
    name: "Emma Davis",
    license: "LEPT-987654",
    specialities: ["Trauma"],
    status: "Pending",
    experience: "4 years",
    clients: 18,
  },
  {
    name: "Oliver Wilson",
    license: "LEPT-852963",
    specialities: ["Depression"],
    status: "Active",
    experience: "5 years",
    clients: 20,
  },

  // To check pagination
  {
    name: "Jay Hodgkinson",
    license: "LICV-784199",
    specialities: ["Anxiety"],
    status: "Active",
    experience: "4 years",
    clients: 12,
  },
  {
    name: "Muhammad Irfan",
    license: "LEPT-67312C",
    specialities: ["CBT"],
    status: "Inactive",
    experience: "2 years",
    clients: 8,
  },
  {
    name: "Sarah Williams",
    license: "LEPT-989833",
    specialities: ["Trauma"],
    status: "Pending",
    experience: "5 years",
    clients: 32,
  },
  {
    name: "Alice Johnson",
    license: "LEPT-123456",
    specialities: ["Anxiety"],
    status: "Active",
    experience: "3 years",
    clients: 15,
  },
  {
    name: "Bob Smith",
    license: "LEPT-654321",
    specialities: ["Depression"],
    status: "Inactive",
    experience: "6 years",
    clients: 22,
  },
  {
    name: "Liam Brown",
    license: "LEPT-321654",
    specialities: ["CBT"],
    status: "Active",
    experience: "1 year",
    clients: 7,
  },
  {
    name: "Emma Davis",
    license: "LEPT-987654",
    specialities: ["Trauma"],
    status: "Pending",
    experience: "4 years",
    clients: 18,
  },
  {
    name: "Oliver Wilson",
    license: "LEPT-852963",
    specialities: ["Depression"],
    status: "Active",
    experience: "5 years",
    clients: 20,
  },
];

const Users = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 4; // 3 rows per page

  const totalPages = Math.ceil(users.length / rowsPerPage);

  const indexOfLastUser = currentPage * rowsPerPage;
  const indexOfFirstUser = indexOfLastUser - rowsPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  const goToPage = (page) => {
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    setCurrentPage(page);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-poppins font-semibold text-xl sm:text-heading-lg text-[#212121]">
            Staff Management
          </h1>
          <p className="font-poppins font-normal text-sm sm:text-[18px] leading-6 text-[#717171]">
            Control user permissions and role assignments
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="w-full sm:w-46 h-11 gap-2 flex justify-center items-center rounded-lg border border-[#42979C] px-4 sm:px-6 py-3 text-sm sm:text-base">
            <img src={supervisorIcon} alt="" className="w-4 h-4" />
            <span className="hidden sm:inline">Add Supervisor</span>
            <span className="sm:hidden">Supervisor</span>
          </button>
          <button className="w-full sm:w-46 h-11 flex justify-center items-center rounded-lg px-4 sm:px-6 py-3 gap-2 text-white bg-[#327276] text-sm sm:text-base">
            <img src={therapistIcon} alt="" className="w-4 h-4" />
            <span className="hidden sm:inline">Add Therapist</span>
            <span className="sm:hidden">Therapist</span>
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          
          <button className="flex bg-white rounded-lg items-center px-3 sm:px-4 py-2 gap-2 text-sm">
            10 <img src={downArrow} alt="" className="w-3 h-3" />
          </button>

          <button className="flex bg-white rounded-lg items-center px-3 sm:px-4 py-2 gap-2 text-sm">
            <span className="hidden sm:inline">Quick action</span>
            <span className="sm:hidden">Action</span>
            <img src={downArrow} alt="" className="w-3 h-3" />
          </button>

        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button className="flex justify-center items-center gap-2 bg-white text-xs sm:text-sm px-2 sm:px-3 py-2 rounded-lg">
            <span className="hidden sm:inline">All Status</span>
            <span className="sm:hidden">Status</span>
            <img src={downArrow} alt="" className="w-3 h-3" />
          </button>
          <div className="relative flex-1 sm:flex-initial">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              placeholder="Search users..."
              className="pl-9 pr-4 py-2 bg-white rounded-lg text-sm w-full sm:w-[240px]"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-x-auto">
        <table className="w-full text-sm table-auto min-w-[800px]">
          <thead className="bg-gray-50 text-gray-500 text-xs">
            <tr>
              <th className="p-4">
                <input type="checkbox" />
              </th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">License</th>
              <th className="p-4 text-left">Specialities</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Experience</th>
              <th className="p-4 text-left">Client</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Profile</th>
            </tr>
          </thead>

          <tbody>
            {currentUsers.map((user, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="p-4">
                  <input type="checkbox" />
                </td>

                {/* Name + Avatar */}
                <td className="p-4">
                  <div className="flex items-center gap-3 whitespace-nowrap">
                    <div className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center text-sm font-semibold">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">
                        {user.email || "user@email.com"}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="p-4 text-gray-600">{user.license}</td>

                {/* Specialities */}
                <td className="p-4">
                  <div className="flex gap-2 flex-wrap">
                    {user.specialities.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Status */}
                <td className="p-4">
                  <span
                    className={`px-3 py-1 text-xs rounded-full
                    ${user.status === "Active" ? "bg-green-100 text-green-700" : ""}
                    ${user.status === "Inactive" ? "bg-red-100 text-red-600" : ""}
                    ${user.status === "Pending" ? "bg-yellow-100 text-yellow-700" : ""}`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="p-4 text-gray-600">{user.experience}</td>
                <td className="p-4 text-gray-600">{user.clients}</td>

                {/* Role */}
                <td className="p-4">
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                      Therapist
                    </span>
                    {i % 2 === 0 && (
                      <span className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                        Supervisor
                      </span>
                    )}
                  </div>
                </td>

                {/* Profile Actions */}
                <td className="p-4 relative">
                  <div className="flex gap-2">
                    {/* Eye Icon */}
                    <Eye
                      size={18}
                      className="cursor-pointer"
                      onClick={() => navigate("staff")}
                    />

                    {/* More Icon */}
                    <MoreHorizontal
                      size={18}
                      className="cursor-pointer"
                      onClick={() =>
                        setOpenDropdown(i === openDropdown ? null : i)
                      }
                    />

                    {/* Dropdown */}
                    {openDropdown === i && (
                      <div
                        className={`absolute right-0 w-48 bg-white rounded-xl shadow-lg border text-sm z-50
          ${i >= currentUsers.length - 2 ? "bottom-full mb-2" : "top-full mt-2"}`}
                      >
                        <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-50">
                          <img src={editIcon} alt="" /> Edit Profile
                        </button>
                        <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-50">
                          <img src={viewIcon} alt="" /> View Profile
                        </button>
                        <button
                          className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-50"
                          onClick={() => {
                            setShowAssignModal(true);
                            setOpenDropdown(null);
                          }}
                        >
                          <img src={supervisorIcon} alt="" /> Assign Supervisor
                        </button>

                        <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-50">
                          <img src={supervisorIcon} alt="" /> Make Supervisor
                        </button>
                        <button className="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-red-50">
                          <img src={inactiveIcon} alt="" /> Mark Inactive
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center p-4 text-xs sm:text-sm text-gray-500 border-t gap-3">
          <span className="text-center sm:text-left">
            Showing {indexOfFirstUser + 1}–
            {Math.min(indexOfLastUser, users.length)} of {users.length}
          </span>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              className="px-2 py-1 rounded border"
            >
              ←
            </button>
            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToPage(idx + 1)}
                className={`px-3 py-1 rounded ${currentPage === idx + 1 ? "bg-teal-600 text-white" : "border"}`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => goToPage(currentPage + 1)}
              className="px-2 py-1 rounded border"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <AssignSupervisorModal
        isOpen={showAssignModal}
        onClose={() => setShowAssignModal(false)}
      />
    </div>
  );
};

export default Users;
