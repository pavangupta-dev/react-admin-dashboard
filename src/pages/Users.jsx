function Users() {
  const users = [
    "Pavan Kumar",
    "Rahul",
    "Sneha",
    "David",
  ];

  return (
    <div>
      <h1>Users</h1>

      <div
        style={{
          marginTop: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {users.map((user, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{user}</h3>
            <p>Active User</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;