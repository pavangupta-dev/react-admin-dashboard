import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/* Hamburger Button */}

      <button
        onClick={() => setShowSidebar(!showSidebar)}
        style={{
          position: "fixed",
          top: "20px",
          left: showSidebar ? "240px" : "20px",
          zIndex: 1000,
          padding: "10px 14px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#1e293b",
          color: "white",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        ☰
      </button>

      {/* Sidebar */}

      {showSidebar && <Sidebar />}

      {/* Main Content */}

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f1f5f9",
        }}
      >
        <Navbar />

        <div
          style={{
            flex: 1,
            padding: "20px",
            marginTop: "40px",
          }}
        >
          <Outlet />
          
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;