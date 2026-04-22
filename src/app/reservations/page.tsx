import Image from "next/image";
import { Info, Calendar, Clock, Minus, Plus, ChevronDown, Utensils, PartyPopper, Accessibility, MapPin, Phone, Mail } from "lucide-react";

export default function Reservations() {
  return (
    <div className="flex flex-col bg-[#FDFBF7]">
      {/* Header with Background Image */}
      <section className="relative h-[60vh] flex flex-col items-center justify-center text-center px-[24px]">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop"
            alt="Coffee cup background"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
          {/* Subtle gradient to blend into the white form section below */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#FDFBF7]"></div>
        </div>
        
        <div className="relative z-10 pt-[80px]">
          <h1 className="text-display-xl text-white mb-[16px] drop-shadow-md">Reserve Your Table</h1>
          <p className="text-body-lg text-white/90 max-w-[600px] mx-auto drop-shadow-md font-light">
            Join us for an unhurried experience of culinary craft and quiet conversation.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="px-[24px] relative z-20 -mt-[120px] mb-[80px]">
        <div className="max-w-[700px] mx-auto bg-white border border-[#DDD5C6] p-[40px] md:p-[64px] shadow-sm">
          <h2 className="text-h2 !text-[28px] text-on-surface text-center mb-[40px]">Make a Reservation</h2>
          
          <form className="flex flex-col gap-[24px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
              <div className="flex flex-col gap-[8px]">
                <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Full Name</label>
                <input type="text" placeholder="e.g. Eleanor Vance" className="border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent placeholder:text-[#A8A092]" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Phone Number</label>
                <input type="tel" placeholder="+44 (0) 7000 000000" className="border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent placeholder:text-[#A8A092]" />
              </div>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Email Address</label>
              <input type="email" placeholder="eleanor@example.com" className="border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent placeholder:text-[#A8A092]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
              <div className="flex flex-col gap-[8px]">
                <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Date</label>
                <div className="relative">
                  <input type="text" placeholder="mm/dd/yyyy" className="w-full border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent placeholder:text-[#A8A092]" />
                  <Calendar size={16} className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[#A8A092] pointer-events-none" />
                </div>
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Time</label>
                <div className="relative">
                  <input type="text" placeholder="18:00" className="w-full border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent placeholder:text-[#A8A092]" />
                  <Clock size={16} className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[#A8A092] pointer-events-none" />
                </div>
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Guests</label>
                <div className="flex items-center justify-between border border-[#DDD5C6] px-[16px] py-[12px] bg-transparent">
                  <button type="button" className="text-[#A8A092] hover:text-[#C46D53] transition-colors"><Minus size={16} /></button>
                  <span className="text-body-sm text-on-surface">2</span>
                  <button type="button" className="text-[#A8A092] hover:text-[#C46D53] transition-colors"><Plus size={16} /></button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
              <div className="flex flex-col gap-[8px]">
                <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Location Preference</label>
                <div className="relative">
                  <select className="w-full appearance-none border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent text-on-surface">
                    <option>Main Dining Room</option>
                    <option>Window Seat</option>
                    <option>Quiet Corner</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[#A8A092] pointer-events-none" />
                </div>
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Occasion</label>
                <div className="relative">
                  <select className="w-full appearance-none border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent text-on-surface">
                    <option>Just Dining</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[#A8A092] pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label className="text-[10px] tracking-widest text-on-surface-variant uppercase">Special Requests (Optional)</label>
              <textarea placeholder="Allergies, dietary requirements, or special notes..." rows={4} className="border border-[#DDD5C6] px-[16px] py-[12px] text-body-sm outline-none focus:border-[#C46D53] transition-colors bg-transparent resize-none placeholder:text-[#A8A092]"></textarea>
            </div>

            <button type="button" className="w-full bg-[#C46D53] text-white py-[16px] text-label-mono text-[11px] tracking-[0.15em] hover:bg-[#A84E32] transition-colors mt-[16px]">
              CONFIRM MY RESERVATION
            </button>
          </form>
        </div>
      </section>

      {/* Reservation Policy */}
      <section className="px-[24px] mb-[120px]">
        <div className="max-w-[700px] mx-auto bg-[#F9F5EE] border border-[#DDD5C6] p-[32px] flex gap-[24px] items-start">
          <div className="w-[24px] h-[24px] bg-[#8B7355] text-white rounded-full flex items-center justify-center shrink-0 mt-[4px]">
            <Info size={14} />
          </div>
          <div>
            <h3 className="text-h3 !text-[18px] text-on-surface mb-[8px] font-semibold">Reservation Policy</h3>
            <p className="text-body-sm text-on-surface-variant leading-relaxed">
              We kindly ask for 24 hours notice for cancellations. Tables are held for 15 minutes past the reservation time. For parties larger than 6, please contact us directly.
            </p>
          </div>
        </div>
      </section>

      {/* The Experience Section */}
      <section className="py-[120px] px-[24px] bg-[#FDFBF7]">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="text-h2 !text-[32px] text-on-surface text-center mb-[80px]">The Moth & Marigold Experience</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] text-center">
            <div className="flex flex-col items-center">
              <Utensils size={32} className="text-[#C46D53] mb-[24px]" />
              <h3 className="text-h3 !text-[18px] text-on-surface mb-[16px] font-semibold">Your Table Awaits</h3>
              <p className="text-body-sm text-on-surface-variant leading-relaxed">
                Carefully curated spaces designed for intimate conversations and lingering evenings.
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <PartyPopper size={32} className="text-[#C46D53] mb-[24px]" />
              <h3 className="text-h3 !text-[18px] text-on-surface mb-[16px] font-semibold">Special Occasions</h3>
              <p className="text-body-sm text-on-surface-variant leading-relaxed">
                Bespoke touches for your milestones, from personalized menus to floral arrangements.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <Accessibility size={32} className="text-[#C46D53] mb-[24px]" />
              <h3 className="text-h3 !text-[18px] text-on-surface mb-[16px] font-semibold">Fully Accessible</h3>
              <p className="text-body-sm text-on-surface-variant leading-relaxed">
                Our ground floor dining room and facilities are designed to welcome everyone comfortably.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Opening Hours & Contact Section */}
      <section className="py-[80px] px-[24px] max-w-[1000px] mx-auto w-full border-t border-[#DDD5C6]/50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[80px]">
          <div>
            <h3 className="text-h3 !text-[24px] text-on-surface mb-[32px]">Opening Hours</h3>
            <div className="flex flex-col gap-[16px] text-body-sm text-on-surface-variant">
              <div className="flex justify-between border-b border-[#DDD5C6]/30 pb-[8px]">
                <span>Monday - Wednesday</span>
                <span>Closed</span>
              </div>
              <div className="flex justify-between border-b border-[#DDD5C6]/30 pb-[8px]">
                <span>Thursday - Saturday</span>
                <span>17:00 - 23:00</span>
              </div>
              <div className="flex justify-between pb-[8px]">
                <span>Sunday</span>
                <span>12:00 - 16:00</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-h3 !text-[24px] text-on-surface mb-[32px]">Contact</h3>
            <div className="flex flex-col gap-[24px] text-body-sm text-on-surface-variant">
              <div className="flex gap-[16px] items-start">
                <MapPin size={20} className="text-[#56423C] shrink-0" />
                <span>14 Marigold Lane<br/>London, W1B 5TE</span>
              </div>
              <div className="flex gap-[16px] items-center">
                <Phone size={20} className="text-[#56423C] shrink-0" />
                <span>+44 (0) 20 7123 4567</span>
              </div>
              <div className="flex gap-[16px] items-center">
                <Mail size={20} className="text-[#56423C] shrink-0" />
                <span>reservations@mothandmarigold.co.uk</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
