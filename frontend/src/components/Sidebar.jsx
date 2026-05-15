import { NavLink } from "react-router-dom";

import {
  MdDashboard,
  MdUploadFile,
  MdAnalytics,
  MdAssessment,
  MdSettings,
} from "react-icons/md";

const Sidebar = () => {
  const menuItems = [
    {
      title: "Dashboard",
      icon: <MdDashboard size={22} />,
      path: "/dashboard",
    },
    {
      title: "Upload Dataset",
      icon: <MdUploadFile size={22} />,
      path: "/upload",
    },
    {
      title: "Forecast",
      icon: <MdAnalytics size={22} />,
      path: "/forecast",
    },
    {
      title: "Reports",
      icon: <MdAssessment size={22} />,
      path: "/reports",
    },
    {
      title: "Settings",
      icon: <MdSettings size={22} />,
      path: "/settings",
    },
  ];

  return (
    <div className="sidebar">
      <div>
        <h1 className="logo">AI Forecast</h1>

        <div className="menu">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "menu-item active-menu" : "menu-item"
              }
            >
              {item.icon}
              <span>{item.title}</span>
            </NavLink>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <p>AI Forecast v1.0</p>
      </div>
    </div>
  );
};

export default Sidebar;