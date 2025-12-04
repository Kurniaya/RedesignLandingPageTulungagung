import { motion, useScroll, useTransform } from "motion/react";
import svgPaths from "../imports/svg-402phskppf";
import { Laptop, Cctv, Database, ShoppingBag, FileText, ChevronRight } from "lucide-react";

interface QuickAccessButtonsProps {
  scrollY: number;
}

export function QuickAccessButtons({ scrollY }: QuickAccessButtonsProps) {
  const buttons = [
    {
      icon: <Laptop className="w-10 h-10" />,
      label: "Pengaduan",
      delay: 0,
    },
    {
      icon: <Cctv className="w-10 h-10" />,
      label: "CCTV",
      delay: 0.1,
    },
    {
      icon: <Database className="w-10 h-10" />,
      label: "Data dan Statistik",
      delay: 0.2,
    },
    {
      icon: <ShoppingBag className="w-10 h-10" />,
      label: "UMKM",
      delay: 0.3,
    },
    {
      icon: <FileText className="w-10 h-10" />,
      label: "Perizinan",
      delay: 0.4,
    },
  ];

  return (
    <div className="absolute content-stretch flex gap-[53px] items-center left-[77px] top-[836px] w-[1358px]">
      {buttons.map((button, index) => (
        <motion.button
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: button.delay, duration: 0.5 }}
          whileHover={{
            scale: 1.1,
            y: -10,
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          }}
          whileTap={{ scale: 0.95 }}
          className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex gap-[10px] items-center justify-center px-[26px] py-[14px] relative rounded-[10px] shrink-0 w-[205px] cursor-pointer border border-solid border-white transition-all"
          style={{
            backgroundImage:
              "linear-gradient(139.574deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(111.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)",
          }}
        >
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="relative shrink-0 text-[#f2f4f7]"
          >
            {button.icon}
          </motion.div>
          <p className="font-['Poppins:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#f2f4f7] text-[16px] text-nowrap whitespace-pre">
            {button.label}
          </p>
        </motion.button>
      ))}

      {/* More Button */}
      <motion.button
        initial={{ opacity: 0, rotate: -90 }}
        whileInView={{ opacity: 1, rotate: 270 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
        whileHover={{ scale: 1.15, rotate: 450 }}
        whileTap={{ scale: 0.9 }}
        className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[26px] py-[14px] relative rounded-[10px] w-[68px] cursor-pointer border border-solid border-white"
        style={{
          backgroundImage:
            "linear-gradient(118.883deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(100.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)",
        }}
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </motion.button>
    </div>
  );
}