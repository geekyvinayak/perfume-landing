import { MotionConfig } from "motion/react";
import OfferBar from "./components/OfferBar.jsx";
import Nav from "./components/Nav.jsx";
import ScrollStory from "./components/ScrollStory.jsx";
import Marquee from "./components/Marquee.jsx";
import StackCards from "./components/StackCards.jsx";
import GalleryStrip from "./components/GalleryStrip.jsx";
import Order from "./components/Order.jsx";
import Faq from "./components/Faq.jsx";
import FinalCta from "./components/FinalCta.jsx";
import Footer from "./components/Footer.jsx";
import StickyBuy from "./components/StickyBuy.jsx";
import WaFloat from "./components/WaFloat.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <OfferBar />
      <Nav />
      <main id="top">
        <ScrollStory />
        <Marquee />
        <StackCards />
        <GalleryStrip />
        <Order />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyBuy />
      <WaFloat />
    </MotionConfig>
  );
}
