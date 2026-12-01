// SidebarItem.jsx
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartGantt,
  faUser,
  faSoap,
  faUserGear
} from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../context/Authcontext";

const Sidebar = () => {
  const { user, role, myDash, setMyDash } = useAuth();

  const handleDashData = (e) => {
    localStorage.setItem("asubebDash", e.target.id); // edit this to the name of your website for setting dashboard menu selected
    setMyDash(e.target.id);
  }

  return (
    <aside className="w-60 p-4">

      <NavLink to="/Clientdash" end
        onClick={handleDashData}
        id="Profile"
        className={({ isActive }) =>
          `flex items-center p-4 rounded-xl font-bold mb-3 ${
            isActive
              ? "bg-violet-900 text-white"
              : "hover:bg-base-300"
          }`
        }
      >
        <FontAwesomeIcon icon={faUser} className="mr-4"/>
        Profile
      </NavLink>

      <NavLink 
          onClick={handleDashData}
          id="Tracking"
          to="/Clientdash/Tracking"
          className={({ isActive }) =>
          `flex items-center p-4 rounded-xl font-bold mb-3 ${
            isActive
              ? "bg-violet-900 text-white"
              : "hover:bg-base-300"
          }`
        }
      >
        <FontAwesomeIcon icon={faChartGantt} className="mr-4"/>
        Tracking
      </NavLink>

      <NavLink
        onClick={handleDashData}
        id="Do My Laundry"
        to="/Clientdash/Wash"
        className={({ isActive }) =>
          `flex items-center p-4 rounded-xl font-bold mb-3 ${
            isActive
              ? "bg-violet-900 text-white"
              : "hover:bg-base-300"
          }`
        }
      >
        <FontAwesomeIcon icon={faSoap} className="mr-4"/>
        Do My Laundry
      </NavLink>

      <NavLink
        onClick={handleDashData}
        id="Account"
        to="/Clientdash/Clientaccount"
        className={({ isActive }) =>
          `flex items-center p-4 rounded-xl font-bold ${
            isActive
              ? "bg-violet-900 text-white"
              : "hover:bg-base-300"
          }`
        }
      >
        <FontAwesomeIcon icon={faUserGear}className="mr-4"/>
        Account
      </NavLink>

    </aside>
  );
};

export default Sidebar;