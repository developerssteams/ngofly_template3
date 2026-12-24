import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <section
        className="w"
        style={{ paddingTop: "28px", display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", gap: "18px" }}
      >
        <div
          className="tile"
          style={{
            gridColumn: "span 7",
            background: "#10245C",
            color: "#fff",
            padding: "clamp(28px, 4vw, 56px)",
            minWidth: "0",
          }}
        >
          <div className="ey3" style={{ color: "#FFE08A" }}>
            Verified causes · Transparent impact
          </div>
          <h1
            style={{
              fontSize: "clamp(34px, 4.6vw, 62px)",
              fontWeight: "800",
              lineHeight: "1.05",
              letterSpacing: "-.03em",
              marginTop: "18px",
            }}
          >
            Every person deserves food, shelter and <span style={{ color: "#FFC233" }}>dignity.</span>
          </h1>
          <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#C8D1E8", marginTop: "20px", maxWidth: "520px" }}>
            We reach people in need with food, education and a way back to a stable life. Your donation goes straight to
            the cause you choose.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
            <Link to="/campaigns" className="b3">
              Donate Now →
            </Link>
            <Link
              to="/#how3"
              className="b3"
              style={{ background: "transparent", color: "#fff", border: "1.5px solid #5A6A96" }}
            >
              See how it works
            </Link>
          </div>
        </div>
        <div className="tile" style={{ gridColumn: "span 5", minHeight: "380px" }}>
          <img
            src="/images/schoolgirls.jpg"
            alt="Smiling schoolgirls holding their textbooks"
            style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
          />
        </div>
        <div
          className="tile"
          style={{
            gridColumn: "span 3",
            background: "#FFC233",
            padding: "26px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "190px",
          }}
        >
          <span style={{ fontWeight: "600" }}>Lives impacted</span>
          <span style={{ fontSize: "42px", fontWeight: "800", letterSpacing: "-.03em" }}>12,500+</span>
        </div>
        <div className="tile" style={{ gridColumn: "span 4", minHeight: "190px" }}>
          <img
            src="/images/outdoor-class.jpg"
            alt="Teacher with children at an outdoor class"
            style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
          />
        </div>
        <div
          className="tile"
          style={{
            gridColumn: "span 5",
            background: "#fff",
            padding: "26px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            justifyContent: "center",
          }}
        >
          <b style={{ fontSize: "16px" }}>Verified campaigns</b>
          <span style={{ color: "#46557C", lineHeight: "1.6" }}>
            ✓ 80G tax receipt &nbsp; ✓ Secure payments &nbsp; ✓ Regular impact updates
          </span>
        </div>
      </section>
      <section className="w" style={{ paddingTop: "18px" }}>
        <div
          className="tile"
          style={{
            background: "#FFC233",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          }}
        >
          <div style={{ padding: "26px 28px", borderRight: "1.5px solid #10245C" }}>
            <div style={{ fontSize: "34.5px", fontWeight: "800", letterSpacing: "-.03em", color: "#10245C" }}>
              12,500+
            </div>
            <div style={{ fontWeight: "600" }}>Lives impacted</div>
          </div>
          <div style={{ padding: "26px 28px", borderRight: "1.5px solid #10245C" }}>
            <div style={{ fontSize: "34.5px", fontWeight: "800", letterSpacing: "-.03em", color: "#10245C" }}>
              3.2 lakh+
            </div>
            <div style={{ fontWeight: "600" }}>Meals served</div>
          </div>
          <div style={{ padding: "26px 28px", borderRight: "1.5px solid #10245C" }}>
            <div style={{ fontSize: "34.5px", fontWeight: "800", letterSpacing: "-.03em", color: "#10245C" }}>48+</div>
            <div style={{ fontWeight: "600" }}>Campaigns completed</div>
          </div>
          <div style={{ padding: "26px 28px", borderRight: "1.5px solid #10245C" }}>
            <div style={{ fontSize: "34.5px", fontWeight: "800", letterSpacing: "-.03em", color: "#10245C" }}>260+</div>
            <div style={{ fontWeight: "600" }}>Volunteers</div>
          </div>
        </div>
      </section>
      <section className="w" style={{ paddingTop: "70px", paddingBottom: "70px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "16px",
          }}
        >
          <div>
            <div className="ey3">Featured campaigns</div>
            <h2 className="h3x">Urgent needs you can support today</h2>
          </div>
          <Link to="/campaigns" className="b3 b3n">
            View all campaigns →
          </Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "36px" }}>
          <article
            className="tile"
            style={{
              background: "#fff",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "20px 32px",
              padding: "16px 28px 16px 16px",
            }}
          >
            <img
              src="/images/grain-hands.jpg"
              alt="Food and learning for children in need"
              style={{ width: "200px", height: "140px", borderRadius: "12px", flex: "none" }}
            />
            <div style={{ flex: "999 1 300px", minWidth: "0" }}>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  background: "#E8ECF7",
                  padding: "5px 10px",
                  borderRadius: "6px",
                }}
              >
                Food
              </span>
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: "700",
                  lineHeight: "1.25",
                  marginTop: "10px",
                  letterSpacing: "-.01em",
                }}
              >
                Food and learning for children in need
              </h3>
              <span style={{ fontSize: "12.5px", color: "#46557C" }}>By Umang Care Foundation · 214 donors</span>
            </div>
            <div style={{ flex: "1 1 220px", minWidth: "0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700" }}>
                <span>₹1,80,000</span>
                <span>60%</span>
              </div>
              <div style={{ height: "12px", background: "#E8ECF7", marginTop: "8px" }}>
                <div style={{ height: "12px", background: "#FFC233", width: "60%" }}></div>
              </div>
              <span style={{ fontSize: "13px", color: "#46557C" }}>Goal ₹3,00,000</span>
            </div>
            <Link to="/campaigns" className="b3">
              Donate
            </Link>
          </article>
          <article
            className="tile"
            style={{
              background: "#fff",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "20px 32px",
              padding: "16px 28px 16px 16px",
            }}
          >
            <img
              src="/images/tree-plantation.jpg"
              alt="Plant a tree with every child in our community"
              style={{ width: "200px", height: "140px", borderRadius: "12px", flex: "none" }}
            />
            <div style={{ flex: "999 1 300px", minWidth: "0" }}>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  background: "#E8ECF7",
                  padding: "5px 10px",
                  borderRadius: "6px",
                }}
              >
                Environment
              </span>
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: "700",
                  lineHeight: "1.25",
                  marginTop: "10px",
                  letterSpacing: "-.01em",
                }}
              >
                Plant a tree with every child in our community
              </h3>
              <span style={{ fontSize: "12.5px", color: "#46557C" }}>By Umang Care Foundation · 96 donors</span>
            </div>
            <div style={{ flex: "1 1 220px", minWidth: "0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700" }}>
                <span>₹67,500</span>
                <span>45%</span>
              </div>
              <div style={{ height: "12px", background: "#E8ECF7", marginTop: "8px" }}>
                <div style={{ height: "12px", background: "#FFC233", width: "45%" }}></div>
              </div>
              <span style={{ fontSize: "13px", color: "#46557C" }}>Goal ₹1,50,000</span>
            </div>
            <Link to="/campaigns" className="b3">
              Donate
            </Link>
          </article>
          <article
            className="tile"
            style={{
              background: "#fff",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "20px 32px",
              padding: "16px 28px 16px 16px",
            }}
          >
            <img
              src="/images/unity-globe.jpg"
              alt="Join hands for our community relief fund"
              style={{ width: "200px", height: "140px", borderRadius: "12px", flex: "none" }}
            />
            <div style={{ flex: "999 1 300px", minWidth: "0" }}>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  background: "#E8ECF7",
                  padding: "5px 10px",
                  borderRadius: "6px",
                }}
              >
                Disaster relief
              </span>
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: "700",
                  lineHeight: "1.25",
                  marginTop: "10px",
                  letterSpacing: "-.01em",
                }}
              >
                Join hands for our community relief fund
              </h3>
              <span style={{ fontSize: "12.5px", color: "#46557C" }}>By Umang Care Foundation · 158 donors</span>
            </div>
            <div style={{ flex: "1 1 220px", minWidth: "0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700" }}>
                <span>₹2,75,000</span>
                <span>55%</span>
              </div>
              <div style={{ height: "12px", background: "#E8ECF7", marginTop: "8px" }}>
                <div style={{ height: "12px", background: "#FFC233", width: "55%" }}></div>
              </div>
              <span style={{ fontSize: "13px", color: "#46557C" }}>Goal ₹5,00,000</span>
            </div>
            <Link to="/campaigns" className="b3">
              Donate
            </Link>
          </article>
        </div>
      </section>
      <section style={{ background: "#10245C", color: "#fff" }}>
        <div className="w" style={{ paddingTop: "64px", paddingBottom: "64px" }}>
          <div className="ey3" style={{ color: "#FFE08A" }}>
            Our services
          </div>
          <h2 className="h3x">Where your support goes</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "18px",
              marginTop: "40px",
            }}
          >
            <article
              className="tile"
              style={{ minHeight: "300px", display: "flex", alignItems: "flex-end", background: "#10245C" }}
            >
              <img
                src="/images/grain-hands.jpg"
                alt="Food distribution"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "16px",
                  background: "#FFC233",
                  color: "#10245C",
                  fontWeight: "800",
                  padding: "6px 12px",
                  borderRadius: "8px",
                }}
              >
                01
              </span>
              <div
                style={{
                  position: "relative",
                  margin: "12px",
                  padding: "18px 20px",
                  background: "rgba(16,36,92,.92)",
                  borderRadius: "14px",
                }}
              >
                <h3 style={{ fontSize: "16.5px", fontWeight: "700" }}>Food distribution</h3>
                <p style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#C8D1E8", marginTop: "6px" }}>
                  Ration kits and fresh meals for families and children who would otherwise go hungry.
                </p>
              </div>
            </article>
            <article
              className="tile"
              style={{ minHeight: "300px", display: "flex", alignItems: "flex-end", background: "#10245C" }}
            >
              <img
                src="/images/outdoor-class.jpg"
                alt="Education support"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "16px",
                  background: "#FFC233",
                  color: "#10245C",
                  fontWeight: "800",
                  padding: "6px 12px",
                  borderRadius: "8px",
                }}
              >
                02
              </span>
              <div
                style={{
                  position: "relative",
                  margin: "12px",
                  padding: "18px 20px",
                  background: "rgba(16,36,92,.92)",
                  borderRadius: "14px",
                }}
              >
                <h3 style={{ fontSize: "16.5px", fontWeight: "700" }}>Education support</h3>
                <p style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#C8D1E8", marginTop: "6px" }}>
                  Free daily classes for children who cannot reach or afford a school.
                </p>
              </div>
            </article>
            <article
              className="tile"
              style={{ minHeight: "300px", display: "flex", alignItems: "flex-end", background: "#10245C" }}
            >
              <img
                src="/images/schoolgirls.jpg"
                alt="Girl child education"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "16px",
                  background: "#FFC233",
                  color: "#10245C",
                  fontWeight: "800",
                  padding: "6px 12px",
                  borderRadius: "8px",
                }}
              >
                03
              </span>
              <div
                style={{
                  position: "relative",
                  margin: "12px",
                  padding: "18px 20px",
                  background: "rgba(16,36,92,.92)",
                  borderRadius: "14px",
                }}
              >
                <h3 style={{ fontSize: "16.5px", fontWeight: "700" }}>Girl child education</h3>
                <p style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#C8D1E8", marginTop: "6px" }}>
                  Books, uniforms and fees so that girls stay in school and finish their studies.
                </p>
              </div>
            </article>
            <article
              className="tile"
              style={{ minHeight: "300px", display: "flex", alignItems: "flex-end", background: "#10245C" }}
            >
              <img
                src="/images/open-class.jpg"
                alt="Community learning centres"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "16px",
                  background: "#FFC233",
                  color: "#10245C",
                  fontWeight: "800",
                  padding: "6px 12px",
                  borderRadius: "8px",
                }}
              >
                04
              </span>
              <div
                style={{
                  position: "relative",
                  margin: "12px",
                  padding: "18px 20px",
                  background: "rgba(16,36,92,.92)",
                  borderRadius: "14px",
                }}
              >
                <h3 style={{ fontSize: "16.5px", fontWeight: "700" }}>Community learning centres</h3>
                <p style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#C8D1E8", marginTop: "6px" }}>
                  Open-air and village classrooms run by trained local volunteers.
                </p>
              </div>
            </article>
            <article
              className="tile"
              style={{ minHeight: "300px", display: "flex", alignItems: "flex-end", background: "#10245C" }}
            >
              <img
                src="/images/women-group.jpg"
                alt="Women empowerment"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "16px",
                  background: "#FFC233",
                  color: "#10245C",
                  fontWeight: "800",
                  padding: "6px 12px",
                  borderRadius: "8px",
                }}
              >
                05
              </span>
              <div
                style={{
                  position: "relative",
                  margin: "12px",
                  padding: "18px 20px",
                  background: "rgba(16,36,92,.92)",
                  borderRadius: "14px",
                }}
              >
                <h3 style={{ fontSize: "16.5px", fontWeight: "700" }}>Women empowerment</h3>
                <p style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#C8D1E8", marginTop: "6px" }}>
                  Self-help groups, skill training and savings support that help women earn independently.
                </p>
              </div>
            </article>
            <article
              className="tile"
              style={{ minHeight: "300px", display: "flex", alignItems: "flex-end", background: "#10245C" }}
            >
              <img
                src="/images/tree-plantation.jpg"
                alt="Tree plantation"
                style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}
              />
              <span
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "16px",
                  background: "#FFC233",
                  color: "#10245C",
                  fontWeight: "800",
                  padding: "6px 12px",
                  borderRadius: "8px",
                }}
              >
                06
              </span>
              <div
                style={{
                  position: "relative",
                  margin: "12px",
                  padding: "18px 20px",
                  background: "rgba(16,36,92,.92)",
                  borderRadius: "14px",
                }}
              >
                <h3 style={{ fontSize: "16.5px", fontWeight: "700" }}>Tree plantation</h3>
                <p style={{ fontSize: "12.5px", lineHeight: "1.6", color: "#C8D1E8", marginTop: "6px" }}>
                  Plantation drives with children that make neighbourhoods greener and healthier.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="how3" className="w" style={{ paddingTop: "70px", paddingBottom: "70px" }}>
        <div className="ey3">How it works</div>
        <h2 className="h3x">From your donation to real help</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
            marginTop: "40px",
          }}
        >
          <div
            className="tile"
            style={{
              background: "#fff",
              padding: "28px",
              borderTop: "6px solid #FFC233",
              borderRadius: "0 0 20px 20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontSize: "43.5px",
                  fontWeight: "800",
                  letterSpacing: "-.04em",
                  color: "#7786B0",
                  lineHeight: "1",
                }}
              >
                01
              </span>
              <span style={{ fontSize: "20.5px", color: "#1B3A8C" }}>→</span>
            </div>
            <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "18px" }}>Find your cause</h3>
            <p style={{ fontSize: "12.5px", lineHeight: "1.65", color: "#46557C", marginTop: "8px" }}>
              Browse verified campaigns and pick the one closest to your heart.
            </p>
          </div>
          <div
            className="tile"
            style={{
              background: "#fff",
              padding: "28px",
              borderTop: "6px solid #FFC233",
              borderRadius: "0 0 20px 20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontSize: "43.5px",
                  fontWeight: "800",
                  letterSpacing: "-.04em",
                  color: "#7786B0",
                  lineHeight: "1",
                }}
              >
                02
              </span>
              <span style={{ fontSize: "20.5px", color: "#1B3A8C" }}>→</span>
            </div>
            <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "18px" }}>Make your donation</h3>
            <p style={{ fontSize: "12.5px", lineHeight: "1.65", color: "#46557C", marginTop: "8px" }}>
              Pay securely by UPI, card or net banking and get your 80G receipt.
            </p>
          </div>
          <div
            className="tile"
            style={{
              background: "#fff",
              padding: "28px",
              borderTop: "6px solid #FFC233",
              borderRadius: "0 0 20px 20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontSize: "43.5px",
                  fontWeight: "800",
                  letterSpacing: "-.04em",
                  color: "#7786B0",
                  lineHeight: "1",
                }}
              >
                03
              </span>
              <span style={{ fontSize: "20.5px", color: "#1B3A8C" }}>→</span>
            </div>
            <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "18px" }}>We deliver the help</h3>
            <p style={{ fontSize: "12.5px", lineHeight: "1.65", color: "#46557C", marginTop: "8px" }}>
              Our team takes your support to the people who need it on the ground.
            </p>
          </div>
          <div
            className="tile"
            style={{
              background: "#fff",
              padding: "28px",
              borderTop: "6px solid #FFC233",
              borderRadius: "0 0 20px 20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontSize: "43.5px",
                  fontWeight: "800",
                  letterSpacing: "-.04em",
                  color: "#7786B0",
                  lineHeight: "1",
                }}
              >
                04
              </span>
              <span style={{ fontSize: "20.5px", color: "#1B3A8C" }}>→</span>
            </div>
            <h3 style={{ fontSize: "16.5px", fontWeight: "700", marginTop: "18px" }}>See your impact</h3>
            <p style={{ fontSize: "12.5px", lineHeight: "1.65", color: "#46557C", marginTop: "8px" }}>
              Receive photos and updates showing exactly what your donation did.
            </p>
          </div>
        </div>
      </section>
      <section style={{ background: "#fff" }}>
        <div
          className="w"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "64px",
            alignItems: "center",
            paddingTop: "64px",
            paddingBottom: "64px",
          }}
        >
          <div style={{ flex: "1 1 400px", minWidth: "0", position: "relative", padding: "0 24px 24px 0" }}>
            <div
              style={{
                position: "absolute",
                right: "0",
                bottom: "0",
                width: "70%",
                height: "70%",
                background: "#FFC233",
                borderRadius: "20px",
              }}
            ></div>
            <img
              src="/images/volunteer-reading.jpg"
              alt="Volunteer reading a book with a group of children"
              style={{ position: "relative", width: "100%", aspectRatio: "5 / 4", borderRadius: "20px" }}
            />
          </div>
          <div style={{ flex: "999 1 440px", minWidth: "0" }}>
            <div className="ey3">Who we are</div>
            <h2 className="h3x">Built on trust, run with full transparency</h2>
            <p style={{ lineHeight: "1.75", color: "#46557C", marginTop: "16px" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most. We believe giving should
              be simple and honest, so every campaign is verified and every rupee is accounted for.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "24px" }}>
              <span
                style={{
                  background: "#F4F6FB",
                  border: "1.5px solid #10245C",
                  borderRadius: "10px",
                  padding: "12px 16px",
                  fontWeight: "600",
                }}
              >
                ✓ Verified causes
              </span>
              <span
                style={{
                  background: "#F4F6FB",
                  border: "1.5px solid #10245C",
                  borderRadius: "10px",
                  padding: "12px 16px",
                  fontWeight: "600",
                }}
              >
                ✓ 80G tax benefit
              </span>
              <span
                style={{
                  background: "#F4F6FB",
                  border: "1.5px solid #10245C",
                  borderRadius: "10px",
                  padding: "12px 16px",
                  fontWeight: "600",
                }}
              >
                ✓ Live impact updates
              </span>
              <span
                style={{
                  background: "#F4F6FB",
                  border: "1.5px solid #10245C",
                  borderRadius: "10px",
                  padding: "12px 16px",
                  fontWeight: "600",
                }}
              >
                ✓ Secure giving
              </span>
            </div>
            <Link to="/about" className="b3 b3n" style={{ marginTop: "28px" }}>
              Know more about us →
            </Link>
          </div>
        </div>
      </section>
      <section className="w" style={{ paddingTop: "70px", paddingBottom: "70px" }}>
        <div className="tile" style={{ background: "#10245C", color: "#fff", padding: "clamp(28px, 4vw, 56px)" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px 40px",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div style={{ flex: "1 1 380px" }}>
              <div className="ey3" style={{ color: "#FFE08A" }}>
                Monthly giving
              </div>
              <h2 className="h3x">Become a monthly hero for a child</h2>
            </div>
            <p style={{ flex: "1 1 320px", lineHeight: "1.7", color: "#C8D1E8" }}>
              A small gift every month lets us plan food and classes in advance. Pick a plan, change or cancel it any
              time.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "14px",
              marginTop: "36px",
            }}
          >
            <div
              style={{
                border: "1.5px solid #3A4F8F",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontWeight: "600", color: "#FFE08A" }}>Supporter</span>
              <span style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-.03em" }}>₹500</span>
              <span style={{ fontSize: "12.5px", color: "#C8D1E8", minHeight: "44px", lineHeight: "1.55" }}>
                Ration support for one child
              </span>
              <Link to="/campaigns" className="b3" style={{ marginTop: "8px" }}>
                Start giving
              </Link>
            </div>
            <div
              style={{
                border: "1.5px solid #3A4F8F",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontWeight: "600", color: "#FFE08A" }}>Sustainer</span>
              <span style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-.03em" }}>₹1,000</span>
              <span style={{ fontSize: "12.5px", color: "#C8D1E8", minHeight: "44px", lineHeight: "1.55" }}>
                Ration and a school kit for one child
              </span>
              <Link to="/campaigns" className="b3" style={{ marginTop: "8px" }}>
                Start giving
              </Link>
            </div>
            <div
              style={{
                border: "1.5px solid #3A4F8F",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontWeight: "600", color: "#FFE08A" }}>Champion</span>
              <span style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-.03em" }}>₹2,500</span>
              <span style={{ fontSize: "12.5px", color: "#C8D1E8", minHeight: "44px", lineHeight: "1.55" }}>
                Food and classes for a small group
              </span>
              <Link to="/campaigns" className="b3" style={{ marginTop: "8px" }}>
                Start giving
              </Link>
            </div>
            <div
              style={{
                border: "1.5px solid #3A4F8F",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontWeight: "600", color: "#FFE08A" }}>Guardian</span>
              <span style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-.03em" }}>₹5,000</span>
              <span style={{ fontSize: "12.5px", color: "#C8D1E8", minHeight: "44px", lineHeight: "1.55" }}>
                A full month of one open class
              </span>
              <Link to="/campaigns" className="b3" style={{ marginTop: "8px" }}>
                Start giving
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#fff" }}>
        <div className="w" style={{ paddingTop: "64px", paddingBottom: "64px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div>
              <div className="ey3">Our donors</div>
              <h2 className="h3x">
                People who made it possible <small className="smp">sample</small>
              </h2>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <div className="tile" style={{ background: "#F4F6FB", padding: "16px 22px" }}>
                <b style={{ fontSize: "20.5px" }}>1,840+</b>
                <div style={{ fontSize: "13px" }}>Total donors</div>
              </div>
              <div className="tile" style={{ background: "#FFC233", padding: "16px 22px" }}>
                <b style={{ fontSize: "20.5px" }}>₹38.6 lakh</b>
                <div style={{ fontSize: "13px" }}>Raised so far</div>
              </div>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "14px",
              marginTop: "36px",
            }}
          >
            <div
              className="tile"
              style={{ background: "#F4F6FB", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "#10245C",
                  color: "#fff",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                A
              </span>
              <b style={{ marginTop: "8px" }}>Anonymous donor</b>
              <span style={{ fontSize: "13px", color: "#46557C" }}>Food and learning</span>
              <b style={{ fontSize: "17.5px", color: "#1B3A8C" }}>₹500</b>
              <span style={{ fontSize: "12px", color: "#46557C" }}>Today</span>
            </div>
            <div
              className="tile"
              style={{ background: "#F4F6FB", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "#10245C",
                  color: "#fff",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                D
              </span>
              <b style={{ marginTop: "8px" }}>Priya S.</b>
              <span style={{ fontSize: "13px", color: "#46557C" }}>Plant a tree</span>
              <b style={{ fontSize: "17.5px", color: "#1B3A8C" }}>₹2,500</b>
              <span style={{ fontSize: "12px", color: "#46557C" }}>Yesterday</span>
            </div>
            <div
              className="tile"
              style={{ background: "#F4F6FB", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "#10245C",
                  color: "#fff",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                D
              </span>
              <b style={{ marginTop: "8px" }}>Rahul M.</b>
              <span style={{ fontSize: "13px", color: "#46557C" }}>Relief fund</span>
              <b style={{ fontSize: "17.5px", color: "#1B3A8C" }}>₹1,100</b>
              <span style={{ fontSize: "12px", color: "#46557C" }}>2 days ago</span>
            </div>
            <div
              className="tile"
              style={{ background: "#F4F6FB", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "#10245C",
                  color: "#fff",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                A
              </span>
              <b style={{ marginTop: "8px" }}>Anonymous donor</b>
              <span style={{ fontSize: "13px", color: "#46557C" }}>Open-air classes</span>
              <b style={{ fontSize: "17.5px", color: "#1B3A8C" }}>₹251</b>
              <span style={{ fontSize: "12px", color: "#46557C" }}>3 days ago</span>
            </div>
            <div
              className="tile"
              style={{ background: "#F4F6FB", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "#10245C",
                  color: "#fff",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                D
              </span>
              <b style={{ marginTop: "8px" }}>Sunita D.</b>
              <span style={{ fontSize: "13px", color: "#46557C" }}>School kits for girls</span>
              <b style={{ fontSize: "17.5px", color: "#1B3A8C" }}>₹5,000</b>
              <span style={{ fontSize: "12px", color: "#46557C" }}>Last week</span>
            </div>
          </div>
        </div>
      </section>
      <section className="w" style={{ paddingTop: "70px", paddingBottom: "70px" }}>
        <div className="ey3">Donor stories</div>
        <h2 className="h3x">
          What our donors say <small className="smp">sample</small>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "18px",
            marginTop: "36px",
          }}
        >
          <figure className="tile" style={{ margin: "0", background: "#fff", padding: "30px" }}>
            <span
              style={{
                position: "absolute",
                right: "0",
                top: "0",
                width: "64px",
                height: "64px",
                background: "#FFC233",
                borderRadius: "0 0 0 20px",
                fontSize: "34.5px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                lineHeight: "1",
                paddingTop: "12px",
                boxSizing: "border-box",
              }}
            >
              ”
            </span>
            <blockquote style={{ margin: "0", lineHeight: "1.7", paddingRight: "48px" }}>
              I sponsor a school kit every month. The photos and the receipt reach me on time, every time.
            </blockquote>
            <figcaption style={{ marginTop: "20px", fontWeight: "700" }}>
              Anita R. <span style={{ fontWeight: "400", color: "#46557C" }}>· Jaipur</span>
            </figcaption>
          </figure>
          <figure className="tile" style={{ margin: "0", background: "#fff", padding: "30px" }}>
            <span
              style={{
                position: "absolute",
                right: "0",
                top: "0",
                width: "64px",
                height: "64px",
                background: "#FFC233",
                borderRadius: "0 0 0 20px",
                fontSize: "34.5px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                lineHeight: "1",
                paddingTop: "12px",
                boxSizing: "border-box",
              }}
            >
              ”
            </span>
            <blockquote style={{ margin: "0", lineHeight: "1.7", paddingRight: "48px" }}>
              We donated on my father's birthday. The team shared pictures from the food drive the same week.
            </blockquote>
            <figcaption style={{ marginTop: "20px", fontWeight: "700" }}>
              Vikram J. <span style={{ fontWeight: "400", color: "#46557C" }}>· Pune</span>
            </figcaption>
          </figure>
          <figure className="tile" style={{ margin: "0", background: "#fff", padding: "30px" }}>
            <span
              style={{
                position: "absolute",
                right: "0",
                top: "0",
                width: "64px",
                height: "64px",
                background: "#FFC233",
                borderRadius: "0 0 0 20px",
                fontSize: "34.5px",
                fontWeight: "800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                lineHeight: "1",
                paddingTop: "12px",
                boxSizing: "border-box",
              }}
            >
              ”
            </span>
            <blockquote style={{ margin: "0", lineHeight: "1.7", paddingRight: "48px" }}>
              Small amount, but I can see exactly where it went. That is why I keep giving here.
            </blockquote>
            <figcaption style={{ marginTop: "20px", fontWeight: "700" }}>
              Meera K. <span style={{ fontWeight: "400", color: "#46557C" }}>· Delhi</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section style={{ background: "#FFC233" }}>
        <div
          className="w"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px 40px",
            alignItems: "center",
            paddingTop: "56px",
            paddingBottom: "56px",
          }}
        >
          <h2
            style={{
              flex: "1 1 380px",
              fontSize: "clamp(24px, 2.8vw, 36px)",
              fontWeight: "800",
              letterSpacing: "-.02em",
              lineHeight: "1.15",
            }}
          >
            Get impact stories and new campaigns in your inbox.
          </h2>
          <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <label htmlFor="e3" style={{ position: "absolute", left: "-9999px" }}>
              Email address
            </label>
            <input
              id="e3"
              type="email"
              placeholder="name@email.com"
              style={{
                flex: "1 1 200px",
                minHeight: "52px",
                borderRadius: "10px",
                border: "1.5px solid #10245C",
                padding: "0 18px",
                font: "500 13px Sora, sans-serif",
                boxSizing: "border-box",
              }}
            />
            <button
              type="button"
              className="b3 b3n"
              style={{ border: "0", cursor: "pointer", fontFamily: "Sora, sans-serif", minHeight: "52px" }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);
