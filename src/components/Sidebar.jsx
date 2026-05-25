import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div 
      style={{
        width: "220px",
        minHeight: "100vh",
        backgroundColor: "#1e293b",
        color: "white",
        padding: "20px",
      }}
    >
      <h2  
        style={{
          marginBottom: "40px",
          fontSize: "24px",
        }}
      >
        Admin Dashboard
      </h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ margin: "20px 0" }}>
          <NavLink 
            to="/" 
            className={({ isActive }) => (isActive ? "active" : "")}
            style={({ isActive }) => ({
              color: "white",
              textDecoration: "none",
              backgroundColor: isActive ? "#334155" : "transparent",
              display: "block",
              padding: "12px",
              borderRadius: "8px",
              transition: "0.3s",
            })}
            onMouseEnter={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "#475569";
              }
            }}
            onMouseLeave={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "transparent";
              }
            }}>
            Dashboard
          </NavLink>
        </li>
        <li style={{ margin: "20px 0" }}>
          <NavLink 
            to="/products"
            className={({ isActive }) => (isActive ? "active" : "")}
            style={({ isActive }) => ({
              color: "white",
              textDecoration: "none",
              backgroundColor: isActive ? "#334155" : "transparent",
              display: "block",
              padding: "12px",
              borderRadius: "8px",
              transition: "0.3s",
            })}
            onMouseEnter={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "#475569";
              }
            }}
            onMouseLeave={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "transparent";
              }
            }}>
              Products
          </NavLink>
        </li>
        <li style={{ margin: "20px 0" }}>
          <NavLink 
            to="/orders"
            className={({ isActive }) => (isActive ? "active" : "")}
            style={({ isActive }) => ({
              color: "white",
              textDecoration: "none",
              backgroundColor: isActive ? "#334155" : "transparent",
              display: "block",
              padding: "12px",
              borderRadius: "8px",
              transition: "0.3s",
            })}
            onMouseEnter={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "#475569";
              }
            }}
            onMouseLeave={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "transparent";
              }
            }}>
            Orders
          </NavLink>
        </li>
        <li style={{ margin: "20px 0" }}>
          <NavLink 
            to="/users"
            className={({ isActive }) => (isActive ? "active" : "")}
            style={({ isActive }) => ({
              color: "white",
              textDecoration: "none",
              backgroundColor: isActive ? "#334155" : "transparent",
              display: "block",
              padding: "12px",
              borderRadius: "8px",
              transition: "0.3s",
            })}
            onMouseEnter={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "#475569";
              }
            }}
            onMouseLeave={(e) => {
              if (!e.currentTarget.classList.contains("active")) {
                e.currentTarget.style.backgroundColor = "transparent";
              }
            }}>
              Users
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;