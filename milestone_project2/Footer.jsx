import React from "react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div><strong>trendora<span className="brand-dot">.</span></strong><p>Everyday finds. A better way to shop.</p></div>
        <span>Made with React · © {new Date().getFullYear()} Trendora</span>
      </div>
    </footer>
  );
}
