import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ background: "#10245C", color: "#C8D1E8", fontSize: "12.5px" }}>
      <div
        className="w"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "36px",
          paddingTop: "64px",
          paddingBottom: "40px",
        }}
      >
        <div>
          <div style={{ fontSize: "17px", fontWeight: "700", color: "#fff", fontFamily: "Sora, sans-serif" }}>
            Umang Care Foundation
          </div>
          <p style={{ marginTop: "12px", lineHeight: "1.7" }}>
            Food, shelter and dignity for people who have no one else to turn to.
          </p>
          <p style={{ marginTop: "14px" }}>Facebook · Instagram · YouTube · LinkedIn</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <b style={{ color: "#fff" }}>Explore</b>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/campaigns">Campaigns</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/documents">Documents</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/membership">Membership</Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <b style={{ color: "#fff" }}>Information</b>
          <Link to="/">Privacy Policy</Link>
          <Link to="/">Terms and Conditions</Link>
          <Link to="/">Refund Policy</Link>
          <Link to="/">80G and Tax Benefit</Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <b style={{ color: "#fff" }}>Get in touch</b>
          <span>Office address, Jaipur, Rajasthan 302001</span>
          <span>+91 98XXX XXXXX</span>
          <span>info@yourngo.org</span>
          <span>Reg. No. XXXXXXXXXX</span>
        </div>
      </div>
      <div
        className="w"
        style={{
          paddingTop: "18px",
          paddingBottom: "22px",
          fontSize: "13px",
          borderTop: "1px solid rgba(255,255,255,.16)",
        }}
      >
        © 2026 Umang Care Foundation. All rights reserved. &nbsp;·&nbsp; We accept UPI, cards and net banking
        &nbsp;·&nbsp; Preview with sample content
      </div>
    </footer>
  );
}
