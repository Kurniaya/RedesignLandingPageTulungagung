import { motion } from "motion/react";
import imgRectangle9 from "figma:asset/940e34352fbe98c704bc97e589045aea7087d3c2.png";
import imgRectangle10 from "figma:asset/162f0362818d2b07eccb3d540855da68f2ff500e.png";
import { ChevronRight } from "lucide-react";

export function NewsSection() {
  const newsItems = [
    {
      title:
        "AJANG KONSERVASI DAN PEREKAT KICAU MANIA SAMBUT HARI JADI KE-820 TULUNGAGUNG",
      date: "Minggu. (23/11/2025)",
      excerpt:
        "Pemerintah Kabupaten Tulungagung melalui Dinas Lingkungan Hidup (DLH) Kabupaten Tulungagung sukses menggelar Pameran dan Lomba Burung Berkicau Tingkat Nasional di Taman Hutan Kota Ketanon.",
      image: imgRectangle9,
    },
    {
      title: "PENUH KHIDMAT - TULUNGAGUNG PERINGATI HARI JADI KE 820",
      date: "Senin, (18/11/2025)",
      excerpt:
        "Pemerintah Kabupaten Tulungagung menggelar Upacara Peringatan Hari Jadi Kabupaten Tulungagung yang ke-820 dengan penuh khidmat di halaman Kantor Pemda Tulungagung mulai pukul 08.00 WIB. Upacara ini...",
      image: imgRectangle10,
    },
  ];

  return (
    <div className="absolute content-stretch flex flex-col gap-[125px] items-start left-[calc(8.33%+61px)] top-[995px] w-[1138px]">
      {/* News Header */}
      <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="content-stretch flex items-center justify-between relative shrink-0 w-[1138px]"
        >
          <p className="font-['Poppins:Bold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[24px] text-white w-[337px]">
            Tulungagung Terkini
          </p>
          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="box-border content-stretch flex gap-[9px] items-center px-[14px] py-[10px] relative rounded-[5px] shrink-0 border-2 border-[#f2f4f7] border-solid cursor-pointer bg-transparent transition-all hover:bg-[#f2f4f7]/10"
          >
            <p className="font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#f2f4f7] text-[14px] text-nowrap whitespace-pre">
              Lihat Semua Berita
            </p>
            <ChevronRight className="w-4 h-4 text-[#f2f4f7]" />
          </motion.button>
        </motion.div>

        {/* News Cards */}
        {newsItems.map((news, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ y: -8 }}
            className="box-border content-stretch flex h-[315px] items-center relative rounded-[50px] shadow-[4px_4px_20px_0px_rgba(0,0,0,0.2)] shrink-0 w-[1138px] overflow-hidden bg-white cursor-pointer group"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="h-[315px] relative shrink-0 w-[451px] overflow-hidden"
            >
              <img
                alt={news.title}
                className="absolute h-full left-0 max-w-none top-0 w-full object-cover"
                src={news.image}
              />
            </motion.div>
            <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[687px] p-[32px]">
              <div className="bg-[#f2f4f7] h-full rounded-tr-[50px] absolute top-0 right-0 left-0 -z-10" />
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + 0.3 }}
                className="font-['Poppins:SemiBold',sans-serif] leading-[32px] not-italic text-[24px] text-black"
              >
                {news.title}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + 0.4 }}
                className="font-['Poppins:Regular',sans-serif] leading-[24px] not-italic text-[16px] text-black text-justify mt-4"
              >
                {news.excerpt}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}