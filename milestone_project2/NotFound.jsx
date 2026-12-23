import React from "react";
import { Link } from "react-router-dom";
export default function NotFound() {
  return <section className="not-found"><span className="error-number">404</span><span className="eyebrow">LOOKS LIKE A WRONG TURN</span><h1>This page took<br /><em>a little detour.</em></h1><p>The page you are looking for may have moved or does not exist.</p><Link to="/" className="primary-button">Back to home <span>↗</span></Link></section>;
}
