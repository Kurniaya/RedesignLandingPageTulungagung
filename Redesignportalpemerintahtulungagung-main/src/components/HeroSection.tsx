import { motion } from "motion/react";
import imgFrame25 from "figma:asset/5305aa00ba24699077797989a3b41f67e5cc2fcc.png";

export function HeroSection() {
  const relatedLinks = [
    "Kementrian Komdigi",
    "Pemprov Jatim",
    "Polres Tulungagung",
    "Kodim Tulungagung",
    "BPS Tulungagung",
    "Sekretariat Daerah",
    "Diskominfo Tulugagung",
  ];

  return (
    <div className="absolute content-end flex flex-wrap gap-[64px] items-end left-[calc(8.33%+62px)] top-[209px] w-[1137px]">
      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="box-border content-stretch flex gap-[10px] items-center justify-center pl-[123px] pr-[107px] py-0 relative shrink-0 w-full"
      >
        <p className="[text-shadow:rgba(0,0,0,0.25)_0px_4px_4px] font-['Poppins:SemiBold',sans-serif] leading-[72px] not-italic relative shrink-0 text-[#2c5e8f] text-[60px] text-nowrap whitespace-pre">
          Ayem Tentrem Mulyo lan Tinoto
        </p>
      </motion.div>

      {/* Featured News Card */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        whileHover={{ scale: 1.02, y: -5 }}
        className="h-[454px] relative rounded-[15px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.15)] shrink-0 w-[743px] overflow-hidden cursor-pointer group"
      >
        <div className="absolute inset-0">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
            alt="Reog Kendang"
            className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[15px] size-full"
            src={imgFrame25}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-[18px] transform transition-transform group-hover:translate-y-[-10px]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-['Poppins:SemiBold',sans-serif] leading-[32px] not-italic text-[24px] text-white mb-2"
          >
            Reog Kendang Pecahkan Rekor Muri
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-['Poppins:Regular',sans-serif] leading-[20px] not-italic text-[14px] text-white"
          >
            Sebanyak 2.400 pelajar dari berbagai jenjang pendidikan di Kabupaten
            Tulungagung Jawa Timur Kamis melakukan tarian massal kesenian
          </motion.p>
        </div>
      </motion.div>

      {/* Related Links Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="bg-[#264968] box-border content-stretch flex gap-[10px] h-[454px] items-center justify-center px-[34px] py-[58px] relative rounded-[15px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.15)] shrink-0 w-[330px]"
      >
        <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="font-['Poppins:SemiBold',sans-serif] leading-[32px] min-w-full not-italic relative shrink-0 text-[24px] text-center text-white w-[min-content] mb-2"
          >
            Laman Terkait
          </motion.p>
          {relatedLinks.map((link, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{
                scale: 1.05,
                backgroundColor: "#ffffff",
                color: "#264968",
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[5px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full cursor-pointer border-none transition-all"
            >
              <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">
                {link}
              </p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}