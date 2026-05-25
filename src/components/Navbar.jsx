import { useLocation,useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");

  navigate("/login");
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard";

      case "/products":
        return "Products";

      case "/orders":
        return "Orders";

      case "/users":
        return "Users";

      default:
        return "Admin Dashboard";
    }
  };  
  return(
   <div
      style={{
        padding: "20px 20px 20px 90px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      <h2 style={{ margin: 0 }}>{getPageTitle()}</h2>

      <button
        onClick={handleLogout}
        style={{
          padding: "10px 16px",
          backgroundColor: "#1e293b",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;