import { motion } from "motion/react";
import imgRectangle5 from "figma:asset/127d43f76538a51afabc687d60575363dd989860.png";
import { MapPin, Mail, Phone, Printer, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Alamat",
      content: "Jl. Ahmad Yani Timur No.36, Kabupaten Tulungagung, Jawa Timur 66217",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "E-mail",
      content: "pemerintahan@tulungagung.go.id",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Telepon",
      content: "(0355) 321884",
    },
    {
      icon: <Printer className="w-6 h-6" />,
      title: "Faksimile",
      content: "+209 1006 0411 310",
    },
  ];

  const socialMedia = [
    { icon: <Facebook className="w-6 h-6" />, name: "Facebook", url: "#" },
    { icon: <Twitter className="w-6 h-6" />, name: "Twitter", url: "#" },
    { icon: <Instagram className="w-6 h-6" />, name: "Instagram", url: "#" },
    { icon: <Youtube className="w-6 h-6" />, name: "Youtube", url: "#" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="absolute left-0 top-[2850px] w-[1512px]"
    >
      {/* Main Footer - Blue Background */}
      <div className="bg-gradient-to-br from-[#264968] to-[#2C5E8F] pt-[64px] pb-[32px] px-[72px]">
        {/* Logo and Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-[16px] mb-[48px]"
        >
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="size-[56px]"
          >
            <img
              alt="Logo Tulungagung"
              className="w-full h-full object-contain"
              src={imgRectangle5}
            />
          </motion.div>
          <div className="text-white">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[18px] leading-[24px]">
              Portal Pemerintah
            </p>
            <p className="font-['Poppins:Bold',sans-serif] text-[24px] leading-[32px]">
              Kabupaten Tulungagung
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] leading-[20px] opacity-80 mt-1">
              Ayem Tentrem Mulyo lan Tinoto
            </p>
          </div>
        </motion.div>

        {/* Contact Information Grid - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[32px] mb-[48px]">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-[#1e4d6b] rounded-[12px] p-[20px] border border-white/10 hover:bg-[#1a4560] transition-all cursor-pointer"
            >
              <div className="flex items-start gap-[12px] mb-[8px]">
                <div className="text-white mt-1">{info.icon}</div>
                <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] leading-[24px] text-white">
                  {info.title}
                </p>
              </div>
              <p className="font-['Poppins:Regular',sans-serif] text-[14px] leading-[20px] text-white/90 pl-[38px]">
                {info.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Social Media Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="border-t border-white/20 pt-[32px]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-[24px]">
            <div>
              <p className="font-['Poppins:SemiBold',sans-serif] text-[18px] text-white mb-2">
                Ikuti Kami
              </p>
              <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-white/80">
                Tetap terhubung dengan update terbaru
              </p>
            </div>
            <div className="flex gap-[16px]">
              {socialMedia.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                    backgroundColor: "#ffffff",
                    color: "#264968",
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="w-[48px] h-[48px] rounded-full bg-[#1e4d6b] flex items-center justify-center text-white cursor-pointer border border-white/20 hover:border-white transition-all"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Copyright Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
        className="bg-[#1a3a4f] py-[20px] px-[72px]"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-[16px]">
          <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-white/80 text-center md:text-left">
            Copyright © 2025 Diskominfo Tulungagung. All rights reserved.
          </p>
          <div className="flex gap-[24px]">
            <motion.a
              href="#"
              whileHover={{ x: 3, color: "#ffffff" }}
              className="font-['Poppins:Regular',sans-serif] text-[14px] text-white/80 hover:text-white transition-colors"
            >
              Kebijakan Privasi
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ x: 3, color: "#ffffff" }}
              className="font-['Poppins:Regular',sans-serif] text-[14px] text-white/80 hover:text-white transition-colors"
            >
              Syarat & Ketentuan
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.footer>
  );
}