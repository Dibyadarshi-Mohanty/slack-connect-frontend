import React from "react";

const NotFound: React.FC = () => {
  return (
    <div style={{ padding: "2rem", textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "4rem", marginBottom: "1rem" }}>404</h1>
      <p style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>Page not found</p>

      <div style={{ fontSize: "1rem", color: "#555" }}>
        <p><strong>For more details, contact:</strong></p>
        <p>Dibyadarshi Mohanty</p>
        <p>Email: <a href="mailto:dibya28.mohanty@gmail.com">dibya28.mohanty@gmail.com</a></p>
        <p>GitHub: <a href="https://github.com/Dibyadarshi-Mohanty" target="_blank" rel="noopener noreferrer">https://github.com/Dibyadarshi-Mohanty</a></p>
        <p>Phone: +91 8658175406</p>

        <p style={{ marginTop: "2rem", fontStyle: "italic" }}>
          No copyright reserved © 2025
        </p>
      </div>
    </div>
  );
};

export default NotFound;
