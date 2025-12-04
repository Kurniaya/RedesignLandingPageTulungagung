import { motion } from "motion/react";
import imgRectangle14 from "figma:asset/3925b49b2c86beeb9757f6a33fac415ce8a0b33a.png";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function EventsCalendarSection() {
  const [activeTab, setActiveTab] = useState<"semarak" | "giat">("semarak");
  const [selectedDate, setSelectedDate] = useState<number>(27);
  const [currentMonth, setCurrentMonth] = useState(10); // November = 10 (0-indexed)
  const [currentYear, setCurrentYear] = useState(2025);

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const eventData = {
    semarak: {
      title: "Selamat Memperingati Hari Guru!",
      image: imgRectangle14,
      description: "Peringatan Hari Guru Nasional 2025 - Memuliakan Guru, Membangun Bangsa",
    },
    giat: {
      title: "Program Pemberdayaan Masyarakat",
      image: "https://images.unsplash.com/photo-1720079385982-ee391e7304a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dWx1bmdhZ3VuZyUyMGluZG9uZXNpYSUyMGNpdHl8ZW58MXx8fHwxNzY0ODI0OTAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Kegiatan pemberdayaan masyarakat dalam rangka meningkatkan kesejahteraan",
    },
  };

  // Events data for different dates
  const eventsData: { [key: string]: Array<{ title: string; time: string }> } = {
    "27-10-2025": [
      { title: "Hari Guru Nasional", time: "08:00 - 12:00 WIB" }
    ],
    "10-10-2025": [
      { title: "Rapat Koordinasi Pemerintah", time: "09:00 - 11:00 WIB" }
    ],
    "15-10-2025": [
      { title: "Sosialisasi Program PKH", time: "13:00 - 16:00 WIB" }
    ],
    "20-10-2025": [
      { title: "Musyawarah Desa", time: "10:00 - 14:00 WIB" }
    ],
  };

  // Get days in month
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const daysInPrevMonth = getDaysInMonth(currentMonth - 1, currentYear);

    const calendarDays = [];

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      calendarDays.push({
        day: daysInPrevMonth - i,
        isCurrentMonth: false,
        isPrevMonth: true,
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      calendarDays.push({
        day: i,
        isCurrentMonth: true,
        isPrevMonth: false,
      });
    }

    // Next month days to fill the grid
    const remainingDays = 35 - calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      calendarDays.push({
        day: i,
        isCurrentMonth: false,
        isPrevMonth: false,
      });
    }

    return calendarDays;
  };

  const calendarDays = generateCalendarDays();
  const currentDate = new Date();
  const isToday = (day: number, isCurrentMonth: boolean) => {
    return (
      isCurrentMonth &&
      day === currentDate.getDate() &&
      currentMonth === currentDate.getMonth() &&
      currentYear === currentDate.getFullYear()
    );
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const getEventsForDate = (day: number) => {
    const dateKey = `${day}-${currentMonth}-${currentYear}`;
    return eventsData[dateKey] || [];
  };

  const hasEvents = (day: number) => {
    const dateKey = `${day}-${currentMonth}-${currentYear}`;
    return eventsData[dateKey] && eventsData[dateKey].length > 0;
  };

  return (
    <div className="absolute left-[72px] top-[1980px] w-[1368px]">
      {/* Tab System */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex gap-[4px] mb-[24px]"
      >
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("semarak")}
          className={`flex-1 px-[32px] py-[16px] rounded-t-[10px] font-['Poppins:SemiBold',sans-serif] text-[20px] transition-all cursor-pointer border-none ${
            activeTab === "semarak"
              ? "bg-[#264968] text-white shadow-lg"
              : "bg-[#f2f4f7] text-[#264968] hover:bg-[#e5e7eb]"
          }`}
        >
          Semarak Hari Besar
        </motion.button>
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("giat")}
          className={`flex-1 px-[32px] py-[16px] rounded-t-[10px] font-['Poppins:SemiBold',sans-serif] text-[20px] transition-all cursor-pointer border-none ${
            activeTab === "giat"
              ? "bg-[#264968] text-white shadow-lg"
              : "bg-[#f2f4f7] text-[#264968] hover:bg-[#e5e7eb]"
          }`}
        >
          Giat Tulungagung
        </motion.button>
      </motion.div>

      {/* Content Area - Responsive Grid */}
      <div className="flex flex-col lg:flex-row gap-[32px]">
        {/* Event Card - Left Side */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          whileHover={{ y: -5 }}
          className="flex-1 h-[565px] relative shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)] rounded-[10px] overflow-hidden cursor-pointer group bg-white"
        >
          {/* Image */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
            className="h-[447px] relative overflow-hidden rounded-t-[10px]"
          >
            {activeTab === "semarak" ? (
              <img
                alt={eventData[activeTab].title}
                className="w-full h-full object-cover"
                src={eventData[activeTab].image}
              />
            ) : (
              <ImageWithFallback
                alt={eventData[activeTab].title}
                className="w-full h-full object-cover"
                src={eventData[activeTab].image}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>

          {/* Card Footer */}
          <div className="bg-white h-[118px] px-[32px] py-[20px] flex items-center justify-center">
            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-['Poppins:Bold',sans-serif] leading-[36px] text-[28px] text-[#264968]"
              >
                {eventData[activeTab].title}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#667085] mt-1"
              >
                {eventData[activeTab].description}
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Calendar Widget - Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-[396px] bg-white rounded-[10px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)] p-[24px]"
        >
          {/* Calendar Header */}
          <div className="mb-[20px]">
            <p className="font-['Poppins:Bold',sans-serif] text-[24px] text-[#264968] mb-1">
              Kalender {currentYear}
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#667085]">
              Jadwal giat oleh Pemerintah Tulungagung
            </p>
          </div>

          {/* Month Navigation */}
          <div className="bg-[#264968] flex items-center justify-between px-[20px] py-[12px] rounded-[8px] mb-[20px]">
            <motion.button
              whileHover={{ scale: 1.1, x: -2 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrevMonth}
              className="text-white cursor-pointer bg-transparent border-none p-1"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-white">
              {monthNames[currentMonth]} {currentYear}
            </p>
            <motion.button
              whileHover={{ scale: 1.1, x: 2 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNextMonth}
              className="text-white cursor-pointer bg-transparent border-none p-1"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Calendar Grid - Days of Week */}
          <div className="grid grid-cols-7 gap-[8px] mb-[8px]">
            {["M", "S", "S", "R", "K", "J", "S"].map((day, index) => (
              <div
                key={index}
                className="text-center font-['Poppins:SemiBold',sans-serif] text-[14px] text-[#667085] py-[8px]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid - Dates */}
          <div className="grid grid-cols-7 gap-[6px] mb-[24px]">
            {calendarDays.map((dayObj, index) => {
              const isTodayDate = isToday(dayObj.day, dayObj.isCurrentMonth);
              const isSelected = dayObj.day === selectedDate && dayObj.isCurrentMonth;
              const hasEvent = dayObj.isCurrentMonth && hasEvents(dayObj.day);

              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.008 }}
                  whileHover={{
                    scale: dayObj.isCurrentMonth ? 1.15 : 1,
                    backgroundColor: dayObj.isCurrentMonth
                      ? isTodayDate
                        ? "#2C5E8F"
                        : "#E5E7EB"
                      : "transparent",
                  }}
                  whileTap={{ scale: dayObj.isCurrentMonth ? 0.95 : 1 }}
                  onClick={() => dayObj.isCurrentMonth && setSelectedDate(dayObj.day)}
                  disabled={!dayObj.isCurrentMonth}
                  className={`h-[44px] flex items-center justify-center rounded-[8px] font-['Poppins:${
                    isTodayDate ? "Bold" : "Regular"
                  }',sans-serif] text-[16px] transition-all cursor-pointer border-none relative ${
                    !dayObj.isCurrentMonth
                      ? "text-[#D1D5DB] cursor-not-allowed"
                      : isTodayDate
                      ? "bg-[#264968] text-white shadow-md"
                      : "bg-transparent text-[#264968] hover:bg-[#F2F4F7]"
                  }`}
                >
                  {dayObj.day}
                  {hasEvent && dayObj.isCurrentMonth && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute bottom-1 w-1.5 h-1.5 bg-[#F59E0B] rounded-full"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Events Display */}
          <div className="border-t border-[#E5E7EB] pt-[12px]">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-[#264968] mb-[12px]">
              Kegiatan Tanggal {selectedDate}
            </p>
            {getEventsForDate(selectedDate).length > 0 ? (
              <div className="space-y-[8px]">
                {getEventsForDate(selectedDate).map((event, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#F9FAFB] rounded-[8px] p-[12px]"
                  >
                    <div className="flex items-start gap-[10px]">
                      <div className="w-[3px] h-[32px] bg-[#264968] rounded-full" />
                      <div>
                        <p className="font-['Poppins:SemiBold',sans-serif] text-[13px] text-[#264968]">
                          {event.title}
                        </p>
                        <p className="font-['Poppins:Regular',sans-serif] text-[11px] text-[#667085] mt-0.5">
                          {event.time}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-[16px]">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="mb-[8px] flex justify-center"
                >
                  <Calendar className="w-10 h-10 text-[#264968] opacity-30" />
                </motion.div>
                <p className="font-['Poppins:Regular',sans-serif] text-[13px] text-[#667085]">
                  Tidak ada kegiatan
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}