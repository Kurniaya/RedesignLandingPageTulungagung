import svgPaths from "./svg-402phskppf";
import imgRectangle5 from "figma:asset/127d43f76538a51afabc687d60575363dd989860.png";
import imgFrame25 from "figma:asset/5305aa00ba24699077797989a3b41f67e5cc2fcc.png";
import imgRectangle9 from "figma:asset/940e34352fbe98c704bc97e589045aea7087d3c2.png";
import imgRectangle10 from "figma:asset/162f0362818d2b07eccb3d540855da68f2ff500e.png";
import imgRectangle14 from "figma:asset/3925b49b2c86beeb9757f6a33fac415ce8a0b33a.png";

function Frame34() {
  return (
    <div className="absolute h-[71px] left-0 top-0 w-[1512px]">
      <div className="absolute bottom-[-1218.31%] left-0 right-0 top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1512 936">
          <g id="Frame 42">
            <path d={svgPaths.p34a5b300} fill="var(--fill-0, #264968)" id="Rectangle 20" />
            <path d={svgPaths.p100c7080} fill="var(--fill-0, #2C5E8F)" id="Union" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute box-border content-stretch flex gap-[111px] h-[71px] items-center left-[-10px] px-[250px] py-[11px] top-[1960px] w-[1512px]">
      <Frame34 />
      <p className="[text-shadow:rgba(0,0,0,0.25)_0px_4px_4px] font-['Poppins:Bold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#f2f4f7] text-[24px] w-[325px]">Semarak Hari Besar</p>
      <p className="[text-shadow:rgba(0,0,0,0.25)_0px_4px_4px] font-['Poppins:Bold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#f2f4f7] text-[24px] w-[285px]">Giat Tulungagung</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-start left-[40px] not-italic pb-[2px] pt-0 px-0 text-[#f2f4f7] top-0 underline w-[198px]">
      <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[14px] w-[140px]">Portal Pemerintah</p>
      <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Medium',sans-serif] leading-[24px] relative shrink-0 text-[16px] w-[212px]">Kabupaten Tulungagung</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[40px] relative shrink-0 w-[243px]">
      <div className="absolute left-0 size-[40px] top-0">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgRectangle5} />
      </div>
      <Frame2 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[-0.02%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Group">
          <circle cx="9.21977" cy="9.21953" id="Oval" r="5.88495" stroke="var(--stroke-0, #98A2B3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p236cec80} id="Path" stroke="var(--stroke-0, #98A2B3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Rectangle"></g>
        </g>
      </svg>
    </div>
  );
}

function InterfaceEssentialSearchLoupe() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Interface, Essential/search-loupe">
      <Group />
    </div>
  );
}

function LeftItem() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Left Item">
      <InterfaceEssentialSearchLoupe />
      <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#98a2b3] text-[12px] text-nowrap underline whitespace-pre">Search</p>
    </div>
  );
}

function ArrowsDiagramsArrow() {
  return <div className="size-[20px]" data-name="Arrows, Diagrams/Arrow" />;
}

function Content() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Content">
      <LeftItem />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <ArrowsDiagramsArrow />
        </div>
      </div>
    </div>
  );
}

function Search() {
  return (
    <div className="bg-[#fdfdfd] box-border content-stretch flex flex-col gap-[10px] items-center justify-center px-[14px] py-[10px] relative rounded-[10px] shrink-0 w-[555px]" data-name="Search">
      <div aria-hidden="true" className="absolute border border-[#eef0f3] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Content />
    </div>
  );
}

function IconsLineArrowDown() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icons/ Line / Arrow down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons/ Line / Arrow down">
          <g id="Vector">
            <path d={svgPaths.p52c2700} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p52c2700} stroke="var(--stroke-1, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.2" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[2px] items-center justify-center p-[10px] relative rounded-[6px] shrink-0 w-[61px]">
      <p className="[text-underline-position:from-font] decoration-solid font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre">IN</p>
      <IconsLineArrowDown />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#264968] h-[89px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#264968] border-[0px_0px_1px] border-solid inset-0 pointer-events-none shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[219px] h-[89px] items-center px-[72px] py-[34px] relative w-full">
          <Frame3 />
          <Search />
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function IconsLineArrowDown1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icons/ Line / Arrow down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons/ Line / Arrow down">
          <g id="Vector">
            <path d={svgPaths.p52c2700} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p52c2700} stroke="var(--stroke-1, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.2" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-end relative shrink-0">
      <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre">Layanan Publik</p>
      <IconsLineArrowDown1 />
    </div>
  );
}

function IconsLineArrowDown2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icons/ Line / Arrow down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons/ Line / Arrow down">
          <g id="Vector">
            <path d={svgPaths.p52c2700} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p52c2700} stroke="var(--stroke-1, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.2" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-end relative shrink-0">
      <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre">Berita Tulungagung</p>
      <IconsLineArrowDown2 />
    </div>
  );
}

function IconsLineArrowDown3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icons/ Line / Arrow down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons/ Line / Arrow down">
          <g id="Vector">
            <path d={svgPaths.p52c2700} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p52c2700} stroke="var(--stroke-1, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.2" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-end relative shrink-0">
      <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre">Call Center</p>
      <IconsLineArrowDown3 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-[#f2f4f7] h-[62px] relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[47px] h-[62px] items-center px-[72px] py-[24px] relative w-full">
          <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre">Home</p>
          <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black text-nowrap underline whitespace-pre">Profil Tulungagung</p>
          <Frame7 />
          <Frame6 />
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[1512px]">
      <Frame4 />
      <Frame8 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute h-[201px] left-[calc(8.33%+52px)] top-[532px] w-[761px]">
      <div className="absolute h-[181px] left-[10px] mix-blend-darken top-[10px] w-[741px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center pl-[123px] pr-[107px] py-0 relative shrink-0 w-[1137px]">
      <p className="[text-shadow:rgba(0,0,0,0.25)_0px_4px_4px] font-['Poppins:SemiBold',sans-serif] leading-[72px] not-italic relative shrink-0 text-[#2c5e8f] text-[60px] text-nowrap whitespace-pre">Ayem Tentrem Mulyo lan Tinoto</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="h-[454px] relative rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[743px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[15px] size-full" src={imgFrame25} />
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[32px] left-[18px] not-italic text-[24px] text-nowrap text-white top-[343px] whitespace-pre">Reog Kendang Pecahkan Rekor Muri</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[79px] leading-[20px] left-[18px] not-italic text-[14px] text-white top-[375px] w-[701px]">Sebanyak 2.400 pelajar dari berbagai jenjang pendidikan di Kabupaten Tulungagung Jawa Timur Kamis melakukan tarian massal kesenian</p>
    </div>
  );
}

function PolresTulungagung() {
  return (
    <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[5px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="Polres Tulungagung">
      <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">Kodim Tulungagung</p>
    </div>
  );
}

function PolresTulungagung1() {
  return (
    <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[5px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="Polres Tulungagung">
      <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">BPS Tulungagung</p>
    </div>
  );
}

function PolresTulungagung2() {
  return (
    <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[5px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="Polres Tulungagung">
      <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">Sekretariat Daerah</p>
    </div>
  );
}

function PolresTulungagung3() {
  return (
    <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[5px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="Polres Tulungagung">
      <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">Diskominfo Tulugagung</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[32px] min-w-full not-italic relative shrink-0 text-[24px] text-center text-white w-[min-content]">Laman Terkait</p>
      <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[3px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="Kementrian Komdigi">
        <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">Kementrian Komdigi</p>
      </div>
      <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[3px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="Pemprov Jatim">
        <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">Pemprov Jatim</p>
      </div>
      <div className="bg-[#f2f4f7] box-border content-stretch flex gap-[10px] items-center justify-center opacity-[0.98] px-0 py-[5px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="Polres Tulungagung">
        <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black text-center w-[233px]">Polres Tulungagung</p>
      </div>
      <PolresTulungagung />
      <PolresTulungagung1 />
      <PolresTulungagung2 />
      <PolresTulungagung3 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="bg-[#264968] box-border content-stretch flex gap-[10px] h-[454px] items-center justify-center px-[34px] py-[58px] relative rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[330px]">
      <Frame11 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute content-end flex flex-wrap gap-[64px] items-end left-[calc(8.33%+62px)] top-[209px] w-[1137px]">
      <Frame />
      <Frame20 />
      <Frame12 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex gap-[10px] items-center justify-center px-[26px] py-[14px] relative rounded-[10px] shrink-0 w-[205px]" style={{ backgroundImage: "linear-gradient(139.574deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(111.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)" }}>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
      <div className="relative shrink-0 size-[40px]" data-name="ic:baseline-laptop">
        <div className="absolute bottom-[16.67%] left-0 right-0 top-[16.67%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 27">
            <path d={svgPaths.p192ec400} fill="var(--fill-0, #F2F4F7)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="font-['Poppins:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#f2f4f7] text-[16px] text-nowrap whitespace-pre">Pengaduan</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex gap-[10px] items-center justify-center px-[26px] py-[14px] relative rounded-[10px] shrink-0 w-[205px]" style={{ backgroundImage: "linear-gradient(139.574deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(111.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)" }}>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
      <div className="relative shrink-0 size-[40px]" data-name="mdi:cctv">
        <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 27">
            <path d={svgPaths.p3aca5980} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="font-['Poppins:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#f2f4f7] text-[16px] text-nowrap whitespace-pre">CCTV</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex items-center justify-center pl-[26px] pr-[28px] py-[14px] relative rounded-[10px] shrink-0 w-[205px]" style={{ backgroundImage: "linear-gradient(139.574deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(111.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)" }}>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
      <div className="mr-[-2px] relative shrink-0 size-[40px]" data-name="ci:data">
        <div className="absolute bottom-[16.67%] left-1/4 right-1/4 top-[16.67%]" data-name="Vector">
          <div className="absolute inset-[-3.75%_-5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 29">
              <path d={svgPaths.pcde00a0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Poppins:Medium',sans-serif] leading-[24px] mr-[-2px] not-italic relative shrink-0 text-[#f2f4f7] text-[16px] text-nowrap whitespace-pre">Data dan Statistik</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex gap-[10px] h-[68px] items-center justify-center px-[26px] py-[14px] relative rounded-[10px] shrink-0 w-[205px]" style={{ backgroundImage: "linear-gradient(139.574deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(111.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)" }}>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
      <div className="relative shrink-0 size-[40px]" data-name="mage:basket-fill">
        <div className="absolute inset-[8.33%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
            <path d={svgPaths.p9e1c380} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="font-['Poppins:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#f2f4f7] text-[16px] text-nowrap whitespace-pre">UMKM</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex gap-[10px] items-center justify-center px-[26px] py-[14px] relative rounded-[10px] shrink-0 w-[205px]" style={{ backgroundImage: "linear-gradient(139.574deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(111.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)" }}>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
      <div className="relative shrink-0 size-[40px]" data-name="uil:envelope">
        <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 27">
            <path d={svgPaths.p3894b100} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="font-['Poppins:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#f2f4f7] text-[16px] text-nowrap whitespace-pre">Perizinan</p>
    </div>
  );
}

function IconsLineArrowDown4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icons/ Line / Arrow down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons/ Line / Arrow down">
          <g id="Vector">
            <path d={svgPaths.p52c2700} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p52c2700} stroke="var(--stroke-1, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.2" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame19() {
  return (
    <div className="backdrop-blur-[10px] backdrop-filter box-border content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[26px] py-[14px] relative rounded-[10px] w-[68px]" style={{ backgroundImage: "linear-gradient(118.883deg, rgba(255, 255, 255, 0.05) 41.253%, rgba(255, 255, 255, 0) 127.67%), linear-gradient(100.473deg, rgba(255, 255, 255, 0.2) 14.752%, rgba(255, 255, 255, 0) 105.58%)" }}>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
      <IconsLineArrowDown4 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute content-stretch flex gap-[53px] items-center left-[77px] top-[836px]">
      <Frame15 />
      <Frame14 />
      <Frame16 />
      <Frame17 />
      <Frame18 />
      <div className="flex h-[68px] items-center justify-center relative shrink-0 w-[48px]" style={{ "--transform-inner-width": "68", "--transform-inner-height": "48" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <Frame19 />
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="box-border content-stretch flex gap-[9px] items-center px-[14px] py-[10px] relative rounded-[5px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#f2f4f7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#f2f4f7] text-[14px] text-nowrap whitespace-pre">Lihat Semua Berita</p>
      <div className="h-[12.728px] relative shrink-0 w-[7.364px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 13">
          <path clipRule="evenodd" d={svgPaths.p1ad99240} fill="var(--fill-0, #F2F4F7)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[1138px]">
      <p className="font-['Poppins:Bold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[24px] text-white w-[337px]">Tulungagung Terkini</p>
      <Frame26 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[1138px]">
      <Frame32 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0">
      <Frame30 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute content-stretch flex gap-[10px] items-center justify-center left-0 top-0 w-[638px]">
      <p className="font-['Poppins:SemiBold',sans-serif] h-[80px] leading-[32px] not-italic relative shrink-0 text-[24px] text-black text-justify w-[636px]">AJANG KONSERVASI DAN PEREKAT KICAU MANIA SAMBUT HARI JADI KE-820 TULUNGAGUNG</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute h-[101px] left-[21px] top-[32px] w-[643px]">
      <Frame24 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[687px]">
      <div className="bg-[#f2f4f7] h-[315px] rounded-tr-[50px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" />
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[146px] leading-[24px] left-[21px] not-italic text-[16px] text-black text-justify top-[133px] w-[637px]">Minggu. (23/11/2025)- Pemerintah Kabupaten Tulungagung melalui Dinas Lingkungan Hidup (DLH) Kabupaten Tulungagung sukses menggelar Pameran dan Lomba Burung Berkicau Tingkat Nasional di Taman Hutan Kota Ketanon.</p>
      <Frame25 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="box-border content-stretch flex h-[315px] items-center relative rounded-[50px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[1138px]">
      <div className="h-[315px] relative shrink-0 w-[451px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[-2.68%] max-w-none top-0 w-[105.35%]" src={imgRectangle9} />
        </div>
      </div>
      <Frame31 />
      <div className="absolute left-[369px] size-px top-[277px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle10} />
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame29 />
      <Frame28 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[451px] top-0 w-[683px]">
      <div className="bg-[#f2f4f7] h-[315px] rounded-tr-[50px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" />
    </div>
  );
}

function Frame46() {
  return (
    <div className="h-[315px] relative rounded-[50px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[1134px]">
      <div className="absolute h-[315px] left-0 top-0 w-[451px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle10} />
      </div>
      <Frame43 />
      <div className="absolute font-['Poppins:Regular',sans-serif] h-[146px] leading-[24px] left-[473px] not-italic text-[16px] text-black text-justify top-[135px] w-[634px]">
        <p className="mb-0">Senin, (18/11/2025) - Pemerintah Kabupaten Tulungagung menggelar Upacara Peringatan Hari Jadi Kabupaten Tulungagung yang ke-820 dengan penuh khidmat di halaman Kantor Pemda Tulungagung mulai pukul 08.00 WIB. Upacara ini...</p>
        <p>&nbsp;</p>
      </div>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] h-[101px] leading-[32px] left-[473px] not-italic text-[24px] text-black text-justify top-[34px] w-[634px]">{`PENUH KHIDMAT - TULUNGAGUNG PERINGATI HARI JADI KE 820 `}</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[125px] items-start left-[calc(8.33%+61px)] top-[995px] w-[1138px]">
      <Frame27 />
      <Frame46 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-[#264968] box-border content-stretch flex gap-[10px] h-[49px] items-center justify-center p-[10px] relative rounded-bl-[10px] rounded-br-[10px] w-[191px]">
      <p className="font-['Poppins:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#f2f4f7] text-[14px] text-nowrap whitespace-pre">Isi Survei Kepuasan</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-start left-[40px] not-italic pb-[2px] pt-0 px-0 text-[#264968] top-0 w-[274px]">
      <p className="font-['Poppins:Regular',sans-serif] leading-[20px] relative shrink-0 text-[14px] w-[140px]">Portal Pemerintah</p>
      <p className="font-['Poppins:Medium',sans-serif] leading-[24px] relative shrink-0 text-[16px] w-[212px]">Kabupaten Tulungagung</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute h-[40px] left-[72px] top-[2954px] w-[313px]">
      <div className="absolute left-0 size-[40px] top-0">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgRectangle5} />
      </div>
      <Frame9 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-center justify-center left-[calc(66.67%-23px)] p-[10px] top-[3036px]">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#264968] text-[16px] text-nowrap whitespace-pre">Media Sosial</p>
    </div>
  );
}

function MdiAddressMarker() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="mdi:address-marker">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="mdi:address-marker">
          <path d={svgPaths.p3aac8400} fill="var(--fill-0, #264968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <MdiAddressMarker />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#264968] text-[16px] text-nowrap whitespace-pre">{`Alamat `}</p>
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[212px]">
      <Frame54 />
      <p className="font-['Poppins:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#264968] text-[12px] w-full">Jl. Ahmad Yani Timur No.36, Kabupaten Tulungagung, Jawa Timur 66217</p>
    </div>
  );
}

function IcBaselineEmail() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="ic:baseline-email">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="ic:baseline-email">
          <path d={svgPaths.p33218b70} fill="var(--fill-0, #264968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <IcBaselineEmail />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#264968] text-[16px] text-nowrap whitespace-pre">E-mail</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[212px]">
      <Frame55 />
      <p className="font-['Poppins:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#264968] text-[12px] w-full">pemerintahan@tulungagung.go.id</p>
    </div>
  );
}

function FormkitTelephone() {
  return (
    <div className="h-[16px] relative shrink-0 w-[15px]" data-name="formkit:telephone">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="formkit:telephone">
          <path d={svgPaths.pc0bfc00} fill="var(--fill-0, #264968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <FormkitTelephone />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#264968] text-[16px] text-nowrap whitespace-pre">Telepon</p>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[212px]">
      <Frame56 />
      <p className="font-['Poppins:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#264968] text-[12px] w-full">(0355) 321884</p>
    </div>
  );
}

function MaterialSymbolsFax() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="material-symbols:fax">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="material-symbols:fax">
          <path d={svgPaths.p33678e00} fill="var(--fill-0, #264968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <MaterialSymbolsFax />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#264968] text-[16px] text-nowrap whitespace-pre">Faksimile</p>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[212px]">
      <Frame57 />
      <p className="[text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#264968] text-[12px] underline w-full">+209 1006 0411 310</p>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[18px] items-center relative shrink-0">
      <Frame49 />
      <Frame50 />
      <Frame51 />
      <Frame52 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="absolute content-stretch flex gap-[18px] items-center left-[75px] top-[3039px]">
      <Frame58 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-center justify-center left-0 p-[10px] top-[3174px] w-[1512px]">
      <p className="basis-0 font-['Poppins:Bold',sans-serif] grow h-full leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[#264968] text-[14px] text-center">Copyright @2025 Diskominfo Tulungagung</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="bg-[#f2f4f7] h-[118px] relative rounded-bl-[10px] rounded-br-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[10px] h-[118px] items-center justify-center px-[50px] py-[32px] relative w-full">
          <p className="font-['Poppins:Bold',sans-serif] leading-[44px] not-italic relative shrink-0 text-[#264968] text-[36px] text-nowrap whitespace-pre">Selamat Memperingati Hari Guru!</p>
        </div>
      </div>
    </div>
  );
}

function Frame38() {
  return (
    <div className="absolute content-stretch flex flex-col h-[683px] items-start left-0 top-0 w-[862px]">
      <div className="basis-0 grow min-h-px min-w-px relative rounded-tl-[10px] rounded-tr-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-tl-[10px] rounded-tr-[10px]">
          <img alt="" className="absolute h-[102.07%] left-0 max-w-none top-[-0.59%] w-full" src={imgRectangle14} />
        </div>
      </div>
      <Frame36 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="h-[683px] relative shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[972px]">
      <Frame38 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-col h-[62px] items-start not-italic relative shrink-0 text-[#264968] text-nowrap w-full whitespace-pre">
      <p className="font-['Poppins:Bold',sans-serif] leading-[30px] relative shrink-0 text-[20px]">Kalender 2025</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[18px] relative shrink-0 text-[12px]">Jadwal giat oleh Pemerintah Tulungagung</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex gap-[10px] h-[35px] items-center justify-center relative shrink-0 w-[300px]">
      <p className="font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#f2f4f7] text-[14px] text-nowrap whitespace-pre">November 2025</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-[#264968] box-border content-stretch flex gap-[10px] h-[35px] items-center justify-center px-[73px] py-[4px] relative rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[301px]">
      <Frame44 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="box-border gap-[3px] grid grid-cols-[repeat(8,_minmax(0px,_1fr))] grid-rows-[repeat(4,_minmax(0px,_1fr))] h-[192px] leading-[30px] not-italic relative shadow-[0px_5px_4px_0px_rgba(0,0,0,0.25)] shrink-0 text-[#264968] text-[20px] text-center w-[301px]">
      <p className="[grid-area:1_/_1] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">1</p>
      <p className="[grid-area:1_/_2] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">2</p>
      <p className="[grid-area:1_/_3] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">3</p>
      <p className="[grid-area:1_/_4] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">4</p>
      <p className="[grid-area:1_/_5] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">5</p>
      <p className="[grid-area:1_/_6] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">6</p>
      <p className="[grid-area:1_/_7] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">7</p>
      <p className="[grid-area:1_/_8] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">8</p>
      <p className="[grid-area:2_/_2] font-['Poppins:Regular',sans-serif] relative shrink-0">10</p>
      <p className="[grid-area:2_/_1] font-['Poppins:Regular',sans-serif] relative shrink-0">9</p>
      <p className="[grid-area:2_/_3] font-['Poppins:Regular',sans-serif] relative shrink-0">11</p>
      <p className="[grid-area:2_/_4] font-['Poppins:Regular',sans-serif] relative shrink-0">12</p>
      <p className="[grid-area:2_/_5] font-['Poppins:Regular',sans-serif] relative shrink-0">13</p>
      <p className="[grid-area:2_/_6] font-['Poppins:Regular',sans-serif] relative shrink-0">14</p>
      <p className="[grid-area:2_/_7] font-['Poppins:Regular',sans-serif] relative shrink-0">15</p>
      <p className="[grid-area:2_/_8] font-['Poppins:Regular',sans-serif] relative shrink-0">16</p>
      <p className="[grid-area:3_/_1] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">17</p>
      <p className="[grid-area:3_/_4] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">20</p>
      <p className="[grid-area:3_/_2] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">18</p>
      <p className="[grid-area:3_/_3] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">19</p>
      <p className="[grid-area:3_/_5] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">21</p>
      <p className="[grid-area:3_/_6] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">22</p>
      <p className="[grid-area:3_/_7] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">23</p>
      <p className="[grid-area:3_/_8] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">24</p>
      <p className="[grid-area:4_/_1] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">25</p>
      <p className="[grid-area:4_/_3] font-['Poppins:Bold',sans-serif] place-self-stretch relative shrink-0">27</p>
      <p className="[grid-area:4_/_4] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">28</p>
      <p className="[grid-area:4_/_6] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">30</p>
      <p className="[grid-area:4_/_5] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">29</p>
      <p className="[grid-area:4_/_2] font-['Poppins:Regular',sans-serif] place-self-stretch relative shrink-0">26</p>
    </div>
  );
}

function SolarCalendarBold() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-[301px]" data-name="solar:calendar-bold">
      <p className="font-['Poppins:Regular',sans-serif] leading-[30px] not-italic relative shrink-0 text-[#264968] text-[20px] text-center text-nowrap whitespace-pre">Tidak ada kegiatan</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[12px] items-start px-0 py-[95px] relative shrink-0 w-full">
      <SolarCalendarBold />
      <div className="relative shrink-0 w-full" data-name="solar:calendar-bold">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="box-border content-stretch flex flex-col gap-[6px] items-center justify-center px-[8px] py-[7px] relative w-full">
            <div className="h-[26.271px] relative shrink-0 w-[80.195px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 81 27">
                <path d={svgPaths.p1dff0b00} fill="var(--fill-0, #264968)" id="Vector" />
              </svg>
            </div>
            <div className="h-[49.51px] relative shrink-0 w-[80.833px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 81 50">
                <path clipRule="evenodd" d={svgPaths.p321d1680} fill="var(--fill-0, #264968)" fillRule="evenodd" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame40() {
  return (
    <div className="basis-0 bg-[#f2f4f7] grow h-full min-h-px min-w-px relative rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] items-start p-[12px] relative size-full">
          <Frame41 />
          <Frame33 />
          <Frame39 />
          <Frame42 />
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="absolute content-stretch flex gap-[66px] items-center left-[72px] top-[2107px] w-[1368px]">
      <Frame37 />
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame40 />
      </div>
      <div className="absolute flex h-0 items-center justify-center left-[1051px] top-[324px] w-[300.007px]">
        <div className="flex-none rotate-[180deg]">
          <div className="h-0 relative w-[300.007px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-2px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 300 2">
                <line id="Line 1" stroke="var(--stroke-0, #264968)" strokeWidth="2" x2="300.007" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Laptop() {
  return (
    <div className="bg-[#f2f4f7] relative size-full" data-name="Laptop">
      <div className="absolute h-[605px] left-0 top-[537px] w-[1512px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1512 605">
          <path d={svgPaths.p2db2fa00} fill="var(--fill-0, #2C5E8F)" id="Rectangle 21" />
        </svg>
      </div>
      <Frame35 />
      <Frame10 />
      <Frame22 />
      <Frame21 />
      <Frame23 />
      <Frame47 />
      <div className="absolute flex h-[191px] items-center justify-center left-0 top-[295px] w-[49px]" style={{ "--transform-inner-width": "191", "--transform-inner-height": "49" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <Frame48 />
        </div>
      </div>
      <Frame13 />
      <Frame59 />
      <Frame53 />
      <Frame60 />
      <Frame45 />
    </div>
  );
}