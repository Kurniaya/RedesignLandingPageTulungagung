import { motion } from "motion/react";
import { useState } from "react";
import svgPaths from "../imports/svg-402phskppf";
import imgRectangle5 from "figma:asset/127d43f76538a51afabc687d60575363dd989860.png";
import { Search, ChevronDown } from "lucide-react";

export function Header() {
  const [searchFocused, setSearchFocused] = useState(false);

  const navItems = [
    { label: "Home", dropdown: false },
    { label: "Profil Tulungagung", dropdown: false },
    { label: "Layanan Publik", dropdown: true },
    { label: "Berita Tulungagung", dropdown: true },
    { label: "Call Center", dropdown: true },
  ];

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="absolute top-0 left-0 w-[1512px] z-50 shadow-lg"
    >
      {/* Top Header */}
      <div className="bg-[#264968] h-[89px] relative">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex gap-[219px] h-[89px] items-center px-[72px] py-[34px] relative w-full">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="h-[40px] relative shrink-0 w-[243px] cursor-pointer"
            >
              <div className="absolute left-0 size-[40px] top-0">
                <img
                  alt="Logo Tulungagung"
                  className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full"
                  src={imgRectangle5}
                />
              </div>
              <div className="absolute box-border content-stretch flex flex-col items-start left-[40px] not-italic pb-[2px] pt-0 px-0 text-[#f2f4f7] top-0 underline w-[198px]">
                <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[14px] w-[140px]">
                  Portal Pemerintah
                </p>
                <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Medium',sans-serif] leading-[24px] relative shrink-0 text-[16px] w-[212px]">
                  Kabupaten Tulungagung
                </p>
              </div>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              animate={{
                boxShadow: searchFocused
                  ? "0 4px 20px rgba(0,0,0,0.15)"
                  : "0 0 0 rgba(0,0,0,0)",
              }}
              className="bg-[#fdfdfd] box-border content-stretch flex flex-col gap-[10px] items-center justify-center px-[14px] py-[10px] relative rounded-[10px] shrink-0 w-[555px] border border-[#eef0f3] transition-all"
            >
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                  <Search className="w-5 h-5 text-[#98a2b3]" />
                  <input
                    type="text"
                    placeholder="Search"
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#98a2b3] text-[12px] bg-transparent border-none outline-none w-full"
                  />
                </div>
              </div>
            </motion.div>

            {/* Language Selector */}
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#e5e7eb" }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#f2f4f7] box-border content-stretch flex gap-[2px] items-center justify-center p-[10px] relative rounded-[6px] shrink-0 w-[61px] cursor-pointer border-none transition-colors"
            >
              <p className="[text-underline-position:from-font] decoration-solid font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre">
                IN
              </p>
              <ChevronDown className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="bg-[#f2f4f7] h-[62px] relative shadow-md">
        <div className="flex flex-row items-center size-full">
          <div className="box-border content-stretch flex gap-[47px] h-[62px] items-center px-[72px] py-[24px] relative w-full">
            {navItems.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -2 }}
                className="content-stretch flex items-end relative shrink-0"
              >
                <motion.a
                  href="#"
                  whileHover={{ color: "#2C5E8F" }}
                  className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre transition-colors cursor-pointer"
                >
                  {item.label}
                </motion.a>
                {item.dropdown && (
                  <motion.div
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}