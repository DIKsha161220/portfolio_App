import React from "react";

const Projects = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>My Projects</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >

        {/* PROJECT 1 */}
        <div
          style={{
            border: "1px solid #e7ddddff",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0 2px 6px rgba(206, 159, 159, 0.1)",
          }}
        >
          <div
            style={{
              height: "120px",
              background: "#a855f7",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              color: "white",
              fontWeight: "bold",
            }}
          >
            💻
          </div>

          <h2 style={{ marginTop: "15px" }}>E-commerce Website</h2>
          <p>
            A fully functional online store with product listing, add-to-cart,
            and checkout features built using React.
          </p>
        </div>

        {/* PROJECT 2 */}
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              height: "120px",
              background: "#d1f63bff",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              color: "white",
              fontWeight: "bold",
            }}
          >
            🌦️
          </div>

          <h2 style={{ marginTop: "15px" }}>Weather App</h2>
          <p>
            A weather dashboard fetching real-time weather information from
            OpenWeather API using React and Fetch API.
          </p>
        </div>

        {/* PROJECT 3 */}
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              height: "120px",
              background: "#22c55e",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              color: "white",
              fontWeight: "bold",
            }}
          >
            🔍
          </div>

          <h2 style={{ marginTop: "15px" }}>Product Explorer</h2>
          <p>
            A React-based mini e-commerce UI displaying products with images,
            price, and details using dynamic routing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
