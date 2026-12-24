import { Link } from "react-router-dom";
import { NavA, LoginLink } from "./NavLinks";

export default function Header() {
  return (
    <header style={{ background: "#10245C", color: "#fff" }}>
      <div
        className="w"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "8px 28px",
          paddingTop: "14px",
          paddingBottom: "14px",
        }}
      >
        <Link to="/" style={{ fontWeight: "800", fontSize: "17.5px", letterSpacing: "-.02em", padding: "10px 0" }}>
          umang<span style={{ color: "#FFC233" }}>.</span>care
        </Link>
        <nav
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0 26px",
            marginLeft: "auto",
            fontSize: "12.5px",
            fontWeight: "500",
          }}
        >
          <NavA to="/" style={{ padding: "12px 0" }}>
            Home
          </NavA>
          <NavA to="/about" style={{ padding: "12px 0" }}>
            About Us
          </NavA>
          <NavA to="/campaigns" style={{ padding: "12px 0" }}>
            Campaigns
          </NavA>
          <NavA to="/gallery" style={{ padding: "12px 0" }}>
            Gallery
          </NavA>
          <NavA to="/documents" style={{ padding: "12px 0" }}>
            Documents
          </NavA>
          <NavA to="/contact" style={{ padding: "12px 0" }}>
            Contact
          </NavA>
        </nav>
        <LoginLink style={{ fontWeight: "600", padding: "12px 4px" }}>Login</LoginLink>
        <Link to="/campaigns" className="b3" style={{ minHeight: "44px" }}>
          Donate Now
        </Link>
      </div>
    </header>
  );
}
