import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/Authcontext';

const Dashboard = () => {
    const { user, role, myDash, setMyDash } = useAuth();
    const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Nav />

      <div className="lg:hidden flex items-center justify-between p-4 bg-base-300 border-b">
        <h2 className="font-bold">
          {myDash ?
            myDash
          :
            "Overview"
          }
        </h2>

        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-xl cursor-pointer">
          <FontAwesomeIcon icon={isSidebarOpen ? faTimes : faBars} />
        </button>
      </div>

      <div className="flex flex-1">

        <div className={`fixed lg:sticky top-20 mt-.5 left-0 h-full py-8 lg:h-fit shadow-sm z-10 bg-base-100 transition-transform duration-300
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0`
        }
        >
          <Sidebar />
        </div>

        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/40 z-5 lg:hidden"onClick={() => setSidebarOpen(false)}/>
        )}

        <main className="flex-1 p-4">
          <Outlet />
        </main>

      </div>

      <Footer />
    </div>
  )
}

export default Dashboard
