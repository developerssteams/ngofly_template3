import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";
import Header from "./Header";
import StickyNav from "./StickyNav";
import Footer from "./Footer";
import WhatsApp from "./WhatsApp";
import ScrollManager from "./ScrollManager";

export default function Layout() {
  return (
    <>
      <div
        id="top"
        style={{ fontFamily: "Sora, sans-serif", color: "#10245C", background: "#F4F6FB", fontSize: "13px" }}
      >
        <TopBar />
        <StickyNav>
          <Header />
        </StickyNav>
        <Outlet />
        <Footer />
      </div>
      <WhatsApp />
      <ScrollManager />
    </>
  );
}
