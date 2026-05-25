import { useEffect, useState } from "react";
import { data } from "react-router-dom";
import { fetchProducts } from "../services/productService";

function Products() {
  const [products,setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const currentProducts = products.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(products.length / productsPerPage);

  useEffect(() => {
  fetchProducts()
    .then((data) => {
      setProducts(data);
      setLoading(false);
    })
    .catch(() => {
      setError("Failed to fetch products");
      setLoading(false);
    });
}, []);
  if (loading) {
    return <h2 style={{padding: "20px"}}>Loading.....</h2>
  }

  if (error) {
    return <h2 style={{ padding: "20px"}}>{error}</h2>
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {currentProducts.map((product) => (
          <div
            key={product.id}
            style={{
              backgroundColor: "white",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 6px 16px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 2px 8px rgba(0,0,0,0.1)";
            }}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h3>{product.title}</h3>

            <p>${product.price}</p>

            <p style={{ color: "gray" }}>
              {product.category}
            </p>
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          style={{
            padding: "10px 18px",
            backgroundColor: "#1e293b",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: currentPage === 1 ? "not-allowed" : "pointer",
            opacity: currentPage === 1 ? 0.5 : 1,
            fontWeight: "bold",
          }}
        >
          Previous
        </button>

        <span style={{
          padding: "10px 15px",
          fontWeight: "bold",
          color: "#1e293b",
        }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={{
            padding: "10px 18px",
            backgroundColor: "#1e293b",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor:
              currentPage === totalPages ? "not-allowed" : "pointer",
            opacity: currentPage === totalPages ? 0.5 : 1,
            fontWeight: "bold",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Products;