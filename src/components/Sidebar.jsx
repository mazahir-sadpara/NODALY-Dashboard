import { NavLink } from "react-router-dom";
import { X } from "lucide-react";

import DashboardIcon from "../assets/sidebar_icons/one.svg?react";
import UsersIcon from "../assets/sidebar_icons/two.svg?react";
import CaseIcon from "../assets/sidebar_icons/three.svg?react";
import AssessmentIcon from "../assets/sidebar_icons/four.svg?react";
import SubscriptionIcon from "../assets/sidebar_icons/five.svg?react";
import AnalyticsIcon from "../assets/sidebar_icons/six.svg?react";
import DataIcon from "../assets/sidebar_icons/seven.svg?react";
import InsightsIcon from "../assets/sidebar_icons/eight.svg?react";
import ProfileIcon from "../assets/sidebar_icons/nine.svg?react";
import LogoutIcon from "../assets/sidebar_icons/ten.svg?react";

const menu = [
  { name: "Dashboard", icon: DashboardIcon, path: "/dashboard" },
  { name: "User Management", icon: UsersIcon, path: "users" },
  { name: "Case Load & Clients", icon: CaseIcon, path: "cases" },
  { name: "Assessments", icon: AssessmentIcon, path: "assessments" },
  { name: "Subscription", icon: SubscriptionIcon, path: "subscription" },
  { name: "Analytics & Reports", icon: AnalyticsIcon, path: "analytics" },
  { name: "Data Management", icon: DataIcon, path: "data" },
  { name: "Organizational Insights", icon: InsightsIcon, path: "insights" },
];

const footer = [
    { name: "My Profile", icon: ProfileIcon, path: "profile" },
    { name: "Logout", icon: LogoutIcon, path: "logout" },
]

const Sidebar = ({ onClose }) => {
  return (
    <div className={`flex bg-white rounded-r-lg py-4 px-2 flex-col justify-between items-between gap-28 h-full w-64 lg:w-auto relative ${onClose ? 'mt-0' : 'mt-6'}`}>
      {/* Mobile close button */}
      {onClose && (
        <div className="lg:hidden absolute top-2 right-2 z-10">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>
      )}
      
      {/* Sidebar Items */}
      <div>
        {menu.map((item) => (
          <NavLink
  key={item.name}
  to={item.path}
  end
  className={({ isActive }) =>
    `group flex items-center px-3 py-4 text-sm transition w-53.75 h-9 gap-2 rounded-lg
    ${isActive 
      ? "bg-[#EBF1F1] text-teal-600 font-medium"
      : "text-gray-600 hover:bg-gray-100 hover:text-teal-600"}`
  }
>
  <item.icon className="w-5 h-5 text-gray-400 group-hover:text-teal-600" />

  <span>{item.name}</span>
</NavLink>

        ))}
      </div>
      
      {/* Footer Items */}
      <div>
        {footer.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center px-3 py-4 text-[#717171]  text-sm transition w-53.75 h-9  gap-2 rounded-lg opacity-100 ${isActive ? "bg-teal-50 text-teal-700 font-medium" : "text-gray-600 hover:bg-gray-100"}`
            }
          >
            <img src={item.icon} alt="" />
            <span className="font-poppins text-sm leading-5 tracking-normal font-normal">
              {item.name}
            </span>
          </NavLink>
        ))}
      </div>

    </div>
  );
};

export default Sidebar;
