import Image from "next/image";
import { Bus, TramFront, Bike, Accessibility, MapPin, Phone } from "lucide-react";

export default function FindUs() {
  return (
    <div className="flex flex-col bg-[#FDFBF7]">
      {/* Header Section */}
      <section className="py-[120px] px-[24px] text-center bg-[#F9F5EE]">
        <div className="max-w-[800px] mx-auto">
          <h1 className="text-display-xl text-on-surface mb-[24px]">Find Us</h1>
          <p className="text-quote-italic text-on-surface-variant text-[20px]">
            Visit our sanctuaries of slow living in the heart of the city.
          </p>
        </div>
      </section>
      
      {/* Location Cards */}
      <section className="py-[80px] px-[24px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[40px]">
          
          {/* Card 1: Old Town */}
          <div className="bg-white border border-[#DDD5C6] flex flex-col p-[8px]">
            <div className="aspect-[16/9] relative overflow-hidden bg-[#EEDCC7]">
              <Image 
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1200&auto=format&fit=crop" 
                alt="Old Town Location" 
                fill 
                className="object-cover" 
              />
              <div className="absolute top-[16px] left-[16px] bg-[#4C6A50]/90 text-white px-[12px] py-[4px] text-[10px] tracking-widest uppercase backdrop-blur-sm shadow-sm font-semibold">
                NOW OPEN
              </div>
            </div>
            <div className="p-[40px] flex flex-col flex-1">
              <h2 className="text-h2 !text-[28px] text-on-surface mb-[8px]">Old Town</h2>
              <p className="text-body-md text-on-surface-variant mb-[32px]">42 Cockburn Street, EH1 1PB</p>
              
              <div className="mb-[40px] flex-1">
                <h4 className="text-[10px] tracking-widest uppercase text-on-surface-variant mb-[16px] font-semibold border-b border-[#DDD5C6]/30 pb-[8px]">OPENING HOURS</h4>
                <div className="flex flex-col gap-[12px] text-body-sm text-on-surface">
                  <div className="flex justify-between">
                    <span className="font-medium">Mon - Thu</span>
                    <span className="text-on-surface-variant">8am - 6pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Fri - Sat</span>
                    <span className="text-on-surface-variant">8am - 8pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday</span>
                    <span className="text-on-surface-variant">9am - 5pm</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-[12px]">
                <button className="w-full bg-[#C46D53] text-white py-[16px] text-label-mono text-[11px] tracking-widest hover:bg-[#A84E32] transition-colors shadow-sm">
                  BOOK A TABLE
                </button>
                <div className="grid grid-cols-2 gap-[12px]">
                  <button className="border border-[#DDD5C6] text-on-surface py-[12px] text-[10px] tracking-widest uppercase hover:bg-[#F9F5EE] hover:border-[#C46D53] hover:text-[#C46D53] transition-colors flex items-center justify-center gap-[8px]">
                    <MapPin size={14} /> DIRECTIONS
                  </button>
                  <button className="border border-[#DDD5C6] text-on-surface py-[12px] text-[10px] tracking-widest uppercase hover:bg-[#F9F5EE] hover:border-[#C46D53] hover:text-[#C46D53] transition-colors flex items-center justify-center gap-[8px]">
                    <Phone size={14} /> CALL
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: New Town */}
          <div className="bg-white border border-[#DDD5C6] flex flex-col p-[8px]">
            <div className="aspect-[16/9] relative overflow-hidden bg-[#EEDCC7]">
              <Image 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1200&auto=format&fit=crop" 
                alt="New Town Location" 
                fill 
                className="object-cover" 
              />
              <div className="absolute top-[16px] left-[16px] bg-[#4C6A50]/90 text-white px-[12px] py-[4px] text-[10px] tracking-widest uppercase backdrop-blur-sm shadow-sm font-semibold">
                NOW OPEN
              </div>
            </div>
            <div className="p-[40px] flex flex-col flex-1">
              <h2 className="text-h2 !text-[28px] text-on-surface mb-[8px]">New Town</h2>
              <p className="text-body-md text-on-surface-variant mb-[32px]">15 Frederick Street, EH2 2EY</p>
              
              <div className="mb-[40px] flex-1">
                <h4 className="text-[10px] tracking-widest uppercase text-on-surface-variant mb-[16px] font-semibold border-b border-[#DDD5C6]/30 pb-[8px]">OPENING HOURS</h4>
                <div className="flex flex-col gap-[12px] text-body-sm text-on-surface">
                  <div className="flex justify-between">
                    <span className="font-medium">Mon - Fri</span>
                    <span className="text-on-surface-variant">7:30am - 7pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Saturday</span>
                    <span className="text-on-surface-variant">8am - 7pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday</span>
                    <span className="text-on-surface-variant">9am - 6pm</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-[12px]">
                <button className="w-full bg-[#C46D53] text-white py-[16px] text-label-mono text-[11px] tracking-widest hover:bg-[#A84E32] transition-colors shadow-sm">
                  BOOK A TABLE
                </button>
                <div className="grid grid-cols-2 gap-[12px]">
                  <button className="border border-[#DDD5C6] text-on-surface py-[12px] text-[10px] tracking-widest uppercase hover:bg-[#F9F5EE] hover:border-[#C46D53] hover:text-[#C46D53] transition-colors flex items-center justify-center gap-[8px]">
                    <MapPin size={14} /> DIRECTIONS
                  </button>
                  <button className="border border-[#DDD5C6] text-on-surface py-[12px] text-[10px] tracking-widest uppercase hover:bg-[#F9F5EE] hover:border-[#C46D53] hover:text-[#C46D53] transition-colors flex items-center justify-center gap-[8px]">
                    <Phone size={14} /> CALL
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="w-full h-[300px] md:h-[400px] bg-[#EEDCC7] relative overflow-hidden flex items-center justify-center border-y border-[#DDD5C6]">
         {/* Simple map aesthetic with CSS gradient lines */}
         <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #ffffff 10px, #ffffff 12px), repeating-linear-gradient(-45deg, transparent, transparent 10px, #ffffff 10px, #ffffff 12px)' }}></div>
         <div className="relative z-10 w-[40px] h-[40px] bg-[#8B7355] rounded-full flex items-center justify-center shadow-lg border-2 border-white cursor-pointer hover:scale-110 transition-transform">
            <MapPin size={20} className="text-white" />
         </div>
      </section>

      {/* Getting Here & Accessibility */}
      <section className="py-[120px] px-[24px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-[40px]">
          
          {/* Getting Here */}
          <div className="bg-[#F9F5EE] p-[40px] md:p-[64px] border border-[#DDD5C6]">
             <h2 className="text-h2 !text-[28px] text-on-surface mb-[48px]">Getting Here</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
                <div className="flex flex-col">
                  <Bus className="text-[#C46D53] mb-[16px]" size={24} />
                  <h4 className="text-[10px] tracking-widest uppercase text-on-surface-variant mb-[12px] font-semibold">BUS</h4>
                  <p className="text-body-sm text-on-surface-variant leading-relaxed">
                    Numerous Lothian Buses serve the city centre. The closest stops are on Princes Street or North Bridge.
                  </p>
                </div>
                <div className="flex flex-col">
                  <TramFront className="text-[#C46D53] mb-[16px]" size={24} />
                  <h4 className="text-[10px] tracking-widest uppercase text-on-surface-variant mb-[12px] font-semibold">TRAM</h4>
                  <p className="text-body-sm text-on-surface-variant leading-relaxed">
                    Princes Street tram stop is a 5-minute walk from both of our locations, connecting directly to the airport.
                  </p>
                </div>
                <div className="flex flex-col">
                  <Bike className="text-[#C46D53] mb-[16px]" size={24} />
                  <h4 className="text-[10px] tracking-widest uppercase text-on-surface-variant mb-[12px] font-semibold">BIKE</h4>
                  <p className="text-body-sm text-on-surface-variant leading-relaxed">
                    Secure cycle parking is available nearby on Waverley Bridge and George Street.
                  </p>
                </div>
             </div>
          </div>

          {/* Accessibility */}
          <div className="bg-white p-[40px] md:p-[64px] border border-[#DDD5C6] relative overflow-hidden flex flex-col justify-center">
             {/* Decorative abstract shape in the corner */}
             <div className="absolute top-[-40px] right-[-40px] w-[150px] h-[150px] bg-[#EEDCC7] rounded-full opacity-30 blur-2xl pointer-events-none"></div>
             
             <div className="relative z-10">
               <Accessibility className="text-[#C46D53] mb-[24px]" size={32} />
               <h2 className="text-h2 !text-[24px] text-on-surface mb-[24px]">Accessibility</h2>
               <div className="flex flex-col gap-[16px] text-body-sm text-on-surface-variant leading-relaxed">
                 <p>
                   Our New Town location offers full step-free access and accessible washroom facilities.
                 </p>
                 <p>
                   Due to the historic nature of the Old Town building, there are two steps at the entrance. Our team is always ready to assist.
                 </p>
               </div>
             </div>
          </div>

        </div>
      </section>

    </div>
  );
}
