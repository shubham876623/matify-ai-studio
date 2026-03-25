import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const location = useLocation();

  // Hide header for /generate and /edit
  const hideHeader =
    location.pathname === "/create" || location.pathname === "/edit" || location.pathname === "/favourites" || location.pathname === "/" ;

  return (
    <div className="layout">
      {/* Fixed Sidebar */}
      <aside className="sidebar">
        <Sidebar />
      </aside>

      {/* Right Side */}
      <div className="main-area">
        {/* Render header only if not hidden */}
        {!hideHeader && (
          <header className="header">
            <Header />
          </header>
        )}

        {/* Scrollable Content */}
        <main
          className="main-content"
          style={{
            marginTop: hideHeader ? "0px" : "60px",
            height: "calc(100vh)",
          }}
        >
          {children}
        </main>

      </div>
    </div>
  );
}