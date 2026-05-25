function Orders() {
  const orders = [
    {
      id: "#1024",
      customer: "John",
      amount: "$250",
    },
    {
      id: "#1025",
      customer: "David",
      amount: "$120",
    },
    {
      id: "#1026",
      customer: "Sarah",
      amount: "$430",
    },
  ];

  return (
    <div>
      <h1>Orders</h1>

      <div
        style={{
          marginTop: "20px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "15px 0",
              borderBottom: "1px solid #ddd",
            }}
          >
            <p>{order.id}</p>
            <p>{order.customer}</p>
            <p>{order.amount}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;