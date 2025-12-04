import { motion } from "motion/react";
import { useState, useEffect } from "react";
import svgPaths from "./imports/svg-402phskppf";
import imgRectangle5 from "figma:asset/127d43f76538a51afabc687d60575363dd989860.png";
import imgFrame25 from "figma:asset/5305aa00ba24699077797989a3b41f67e5cc2fcc.png";
import imgRectangle9 from "figma:asset/940e34352fbe98c704bc97e589045aea7087d3c2.png";
import imgRectangle10 from "figma:asset/162f0362818d2b07eccb3d540855da68f2ff500e.png";
import imgRectangle14 from "figma:asset/3925b49b2c86beeb9757f6a33fac415ce8a0b33a.png";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { QuickAccessButtons } from "./components/QuickAccessButtons";
import { NewsSection } from "./components/NewsSection";
import { EventsCalendarSection } from "./components/EventsCalendarSection";
import { Footer } from "./components/Footer";

export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#f2f4f7] relative w-[1512px] h-[3400px] mx-auto overflow-hidden">
      {/* Background Decorative Wave */}
      <div className="absolute h-[605px] left-0 top-[537px] w-[1512px] pointer-events-none overflow-hidden">
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1512 605"
        >
          <path
            d={svgPaths.p2db2fa00}
            fill="var(--fill-0, #2C5E8F)"
            id="Rectangle 21"
          />
        </motion.svg>
      </div>

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Quick Access Buttons */}
      <QuickAccessButtons scrollY={scrollY} />

      {/* News Section */}
      <NewsSection />

      {/* Events and Calendar Section */}
      <EventsCalendarSection />

      {/* Footer */}
      <Footer />

      {/* Survey Feedback Button - Fixed on left side */}
      <motion.div
        initial={{ x: -200 }}
        animate={{ x: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
        className="absolute left-0 top-[295px] z-50"
      >
        <div className="flex h-[191px] items-center justify-center w-[49px]">
          <div className="flex-none rotate-[270deg]">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#264968] box-border content-stretch flex gap-[10px] h-[49px] items-center justify-center p-[10px] relative rounded-bl-[10px] rounded-br-[10px] w-[191px] cursor-pointer border-none shadow-lg hover:shadow-xl transition-shadow"
            >
              <p className="font-['Poppins:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#f2f4f7] text-[14px] text-nowrap whitespace-pre">
                Isi Survei Kepuasan
              </p>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}