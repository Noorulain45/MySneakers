import HeroBanner from "./components/HeroBanner";
import NewArrivals from "./components/NewArrivals";
import TopSneakers from "./components/TopSneakers";
import CategorySection from "./components/CategorySection";
import MembershipBanner from "./components/MembershipBanner";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <NewArrivals />
      <TopSneakers />
      <CategorySection />
      <MembershipBanner />
      {/* Glory to Ukraine */}
      <div style={{
        textAlign: "center",
        padding: "48px 0 48px",
        borderTop: "1px solid #eee",
      }}>
        <p style={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 400,
          fontSize: 13,
          letterSpacing: 3,
          color: "#888",
          textTransform: "uppercase",
          margin: "0 0 12px 0",
        }}>
          THANKS FOR WATCHING
        </p>
        <p style={{
          fontFamily: "Montserrat, sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: 28,
          color: "black",
          margin: "0 0 12px 0",
        }}>
          Glory to Ukraine
        </p>
        <div style={{ display: "flex", justifyContent: "center", margin: 0 }}>
          <Image src="/ukr.png" alt="Ukraine flag" width={48} height={32} style={{ objectFit: "contain" }} />
        </div>
      </div>
    </>
  );
}
