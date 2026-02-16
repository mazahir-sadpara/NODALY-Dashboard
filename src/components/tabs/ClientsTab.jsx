import { Eye, Search} from "lucide-react";
import { useState } from "react";
// import { , Eye, MoreHorizontal, Check, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import downArrow from "../../assets/users_page_icons/Down-Arrow.svg";


const ClientsTab = () => {
  const navigate = useNavigate();

  const clients = [
  {
    name: "Jay Hargudson",
    email: "jay_h@marriot.com",
    tags: ["anxiety", "CBT"],
    status: "Active",
    dob: "29 Dec 2011",
    age: 14,
    lastSession: "29 Dec 2022",
    sessions: 12,
  },
  {
    name: "Mohammad Karim",
    email: "m_karim@marriot.com",
    tags: ["depression", "trauma"],
    status: "Active",
    dob: "24 Dec 1999",
    age: 22,
    lastSession: "24 Dec 2022",
    sessions: 14,
  },
  {
    name: "Josh Adam",
    email: "joshadam@gmail.com",
    tags: ["ADHD", "behavioral"],
    status: "Discharged",
    dob: "24 Dec 1993",
    age: 32,
    lastSession: "24 Dec 2022",
    sessions: 16,
  },
  {
    name: "Linda Blair",
    email: "lindablair@gmail.com",
    tags: ["grief", "support"],
    status: "Active",
    dob: "18 Dec 1980",
    age: 45,
    lastSession: "18 Dec 2022",
    sessions: 18,
  },
  {
    name: "Tracy Williams",
    email: "tracywilliam@marriot.com",
    tags: ["depression", "CBT"],
    status: "Active",
    dob: "12 Dec 1970",
    age: 65,
    lastSession: "12 Dec 2022",
    sessions: 20,
  },
  {
    name: "Lisa Thompson",
    email: "lisa.thompson@email.com",
    tags: ["trauma", "PTSD"],
    status: "Discharged",
    dob: "19 Sep 2000",
    age: 25,
    lastSession: "19 Sep 2022",
    sessions: 15,
  },
  {
    name: "Jennifer Martinez",
    email: "jennifer.martinez@email.com",
    tags: ["ADHD", "behavioral"],
    status: "Discharged",
    dob: "10 Aug 1990",
    age: 35,
    lastSession: "10 Aug 2022",
    sessions: 12,
  },
];


  const [currentPage, setCurrentPage] = useState(1);
const rowsPerPage = 4;

const totalPages = Math.ceil(clients.length / rowsPerPage);

const indexOfLastClient = currentPage * rowsPerPage;
const indexOfFirstClient = indexOfLastClient - rowsPerPage;

const currentClients = clients.slice(
  indexOfFirstClient,
  indexOfLastClient
);

const goToPage = (page) => {
  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;
  setCurrentPage(page);
};




  return (
    <>
      {/* Controls */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button className="flex bg-white rounded-lg items-center px-4 py-2 gap-2">
            10 <img src={downArrow} alt="" />
          </button>

          <button className="flex bg-white rounded-lg  items-center px-4 py-2 gap-2">
            Quick action <img src={downArrow} alt="" />
          </button>
        </div>

        <div className=" flex items-center gap-3">
          <button className=" flex justify-center items-center gap-2 bg-white text-sm px-3 py-2 rounded-lg">
            All Status <img src={downArrow} alt="" />
          </button>
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              placeholder="Search users..."
              className="pl-9 pr-4 py-2 bg-white rounded-lg text-sm w-[240px]"
            />
          </div>
        </div>
      </div>

{/* Table */}
<div className="bg-white rounded-xl overflow-hidden mt-4">
  <table className="w-full text-sm table-auto">

    {/* Header */}
    <thead className="bg-gray-50 text-gray-500 text-xs">
      <tr>
        <th className="p-4 text-left">Name</th>
        <th className="p-4 text-left">Tags</th>
        <th className="p-4 text-left">Status</th>
        <th className="p-4 text-left">DOB</th>
        <th className="p-4 text-left">Age</th>
        <th className="p-4 text-left">Last Session</th>
        <th className="p-4 text-left">Sessions</th>
        <th className="p-4 text-center">Profile</th>
      </tr>
    </thead>

    {/* Body */}
    <tbody>
      {currentClients.map((client, i) => (
        <tr key={i} className="hover:bg-gray-50">

          {/* Name + Avatar */}
          <td className="p-4">
            <div className="flex items-center gap-3 whitespace-nowrap">
              <div className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center text-sm font-semibold text-pink-700">
                {client.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>

              <div>
                <p className="font-medium text-gray-900">{client.name}</p>
                <p className="text-xs text-gray-500">{client.email}</p>
              </div>
            </div>
          </td>

          {/* Tags */}
          <td className="p-4">
            <div className="flex gap-2 flex-wrap">
              {client.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </td>

          {/* Status */}
          <td className="p-4">
            <span
              className={`px-3 py-1 text-xs rounded-full
                ${
                  client.status === "Active"
                    ? "bg-green-100 text-green-700"
                    : ""
                }
                ${
                  client.status === "Discharged"
                    ? "bg-red-100 text-red-600"
                    : ""
                }
              `}
            >
              {client.status}
            </span>
          </td>

          <td className="p-4 text-gray-600">{client.dob}</td>
          <td className="p-4 text-gray-600">{client.age}</td>
          <td className="p-4 text-gray-600">{client.lastSession}</td>
          <td className="p-4 text-gray-600">{client.sessions}</td>

          {/* Profile */}
          <td className="p-4 text-center">
            <Eye
              size={18}
              className="cursor-pointer text-gray-500 hover:text-gray-700"
              onClick={() => navigate("/dashboard/client-detail")}
            />
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

{/* Pagination */}
<div className="flex justify-between items-center p-4 text-sm text-gray-500 border-t">
  <span>
    Showing {indexOfFirstClient + 1}–
    {Math.min(indexOfLastClient, clients.length)} of {clients.length}
  </span>

  <div className="flex items-center gap-2">
    {/* Previous */}
    <button
      onClick={() => goToPage(currentPage - 1)}
      className="px-2 py-1 rounded border"
    >
      ←
    </button>

    {/* Page Numbers */}
    {[...Array(totalPages)].map((_, idx) => (
      <button
        key={idx}
        onClick={() => goToPage(idx + 1)}
        className={`px-3 py-1 rounded ${
          currentPage === idx + 1
            ? "bg-teal-600 text-white"
            : "border"
        }`}
      >
        {idx + 1}
      </button>
    ))}

    {/* Next */}
    <button
      onClick={() => goToPage(currentPage + 1)}
      className="px-2 py-1 rounded border"
    >
      →
    </button>
  </div>
</div>


    </>
  );
};

export default ClientsTab;
