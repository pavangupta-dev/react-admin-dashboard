function Dashboard() {
  const cards = [
    {
      title: "Total Products",
      value: "100+",
    },
    {
      title: "Total Orders",
      value: "250+",
    },
    {
      title: "Users",
      value: "120+",
    },
    {
      title: "Revenue",
      value: "$12K",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px",
          width: "100%",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{card.title}</h3>

            <h1>{card.value}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;