import { useState } from "react";
import { Search, X, Check } from "lucide-react";
import Modal from "./Modal";

import imageOne from "../../src/assets/users_page_icons/img1.jpg";
import imageTwo from "../../src/assets/users_page_icons/img2.jpg";
import imageThree from "../../src/assets/users_page_icons/img3.jpg";

const supervisors = [
  {
    id: 1,
    name: "John Doe",
    role: "Licensed Psychologist",
    status: "Active",
    image: imageOne,
  },
  {
    id: 2,
    name: "Williams James",
    role: "Licensed Psychologist",
    status: "Active",
    image: imageTwo,
  },
  {
    id: 3,
    name: "Katrina Williams",
    role: "Licensed Psychologist",
    status: "Inactive",
    image: imageThree,
  },
];

const AssignSupervisorModal = ({ isOpen, onClose }) => {
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

  const toggleUser = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((u) => u !== id) : [...prev, id]
    );
  };

  const filtered = supervisors.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className=" h-[468px] bg-white rounded-xl shadow-lg flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-[20px] font-semibold text-gray-900">
            Assign Supervisors
          </h2>

          <X
            size={18}
            className="text-gray-400 cursor-pointer hover:text-gray-600"
            onClick={onClose}
          />
        </div>

        {/* Search */}
        <div className="px-6 pb-4">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full h-[40px] pl-9 pr-4 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* Scroll Area */}
        <div className="flex-1 overflow-y-auto px-6 space-y-3">
          {filtered.map((user) => (
            <div
              key={user.id}
              onClick={() => toggleUser(user.id)}
              className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition"
            >
              <input
                type="checkbox"
                checked={selected.includes(user.id)}
                onChange={() => toggleUser(user.id)}
                onClick={(e) => e.stopPropagation()}
                className="w-4 h-4 accent-teal-600"
              />

              {/* Avatar Image */}
              <img
                src={user.image}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover border border-gray-200"
              />

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-gray-900">
                    {user.name}
                  </p>

                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>

                <p className="text-xs text-gray-500 mt-1">
                  {user.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t bg-white">
          <p className="text-sm text-gray-500">
            {selected.length} client(s) selected
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>

            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition">
              <Check size={16} />
              Assign supervisor
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default AssignSupervisorModal;
