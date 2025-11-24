import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "10px",
        textAlign: "center",
        background: "#9f1616ff",
        marginTop: "30px"
        
      }}
    >
      © {new Date().getFullYear()} My Portfolio
    </footer>
  );
};

export default Footer;
