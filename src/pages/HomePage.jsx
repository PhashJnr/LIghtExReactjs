import styles from "../pages/landing.module.css";
import NavBar from "../components/Landing/NavBar";
import Hero from "../components/Landing/Hero";
import WalkThrough from "../components/Landing/WalkThrough";
import Explore from "../components/Landing/Explore";
import CryptoAdven from "../components/Landing/CryptoAdven";
import LandingStats from "../components/Landing/LandingStats";
import Footer from "../components/Landing/Footer";

function HomePage() {
  return (
    <div
      className={`bg-[radial-gradient(circle_at_top_left,_#0a0a0a,_#1c0f2e)] overflow-x-hidden w-full`}
    >
      <NavBar />
      <main className="px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
        <Hero />
        <WalkThrough />
        <Explore />
        <CryptoAdven />
        <LandingStats />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
