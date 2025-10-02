import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "10px 0",
        marginTop: "20px",
      }}
    >
      <p style={{ fontSize: "12px" }}>
        © {new Date().getFullYear()} | Edited by Prince {}
        <span className="text-pink-600 font-bold">A</span>
        <span className="text-green-400">sa</span>
        <span className="text-blue-600">d</span>
        <span className="text-fuchsia-600">ul</span>
      </p>
    </footer>
  );
};

export default Footer;
