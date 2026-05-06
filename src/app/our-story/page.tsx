import Image from "next/image";
import Link from "next/link";
import { Leaf, Users, HandHeart, Recycle, Quote } from "lucide-react";

export default function OurStory() {
  return (
    <div className="flex flex-col bg-[#FDFBF7]">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full bg-[#33302a]">
        <Image
          src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=2000&auto=format&fit=crop"
          alt="Founder portrait"
          fill
          className="object-cover opacity-60 grayscale"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-[24px]">
          <h1 className="text-[40px] md:text-display-xl text-white max-w-[800px] font-semibold leading-tight drop-shadow-lg">
            Born from a love of the unhurried morning.
          </h1>
        </div>
      </section>

      {/* Section 1 */}
      <section className="py-[80px] md:py-[120px] px-[24px] bg-[#FDFBF7]">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[40px] md:gap-[80px] items-center">
          <div className="order-2 md:order-1">
             <h2 className="text-h2 text-on-surface mb-[24px]">It started with a bad cup of coffee.</h2>
             <p className="text-body-md text-on-surface-variant leading-relaxed mb-[16px]">
               We were sitting in a sterile, rushed environment, drinking something that tasted like an afterthought. That moment crystallized a desire for something different: a space where time slows down, and every detail is considered. 
             </p>
             <p className="text-body-md text-on-surface-variant leading-relaxed">
               We wanted to build a sanctuary for those who appreciate the quiet ritual of a morning brew.
             </p>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
             <div className="aspect-square w-full max-w-[400px] bg-[#1a1a1a] p-[16px] border border-[#DDD5C6] shadow-sm relative">
                <div className="relative w-full h-full">
                  <Image src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop" alt="Latte art" fill className="object-cover" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="py-[80px] md:py-[120px] px-[24px] bg-[#F9F5EE]">
        <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[40px] md:gap-[80px] items-center">
          <div className="flex justify-center">
             <div className="aspect-[4/5] w-full max-w-[400px] bg-white p-[16px] border border-[#DDD5C6] shadow-sm relative">
                <div className="relative w-full h-full">
                  <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=800&auto=format&fit=crop" alt="Coffee beans in a bowl" fill className="object-cover" />
                </div>
             </div>
          </div>
          <div>
            <h2 className="text-h2 text-on-surface mb-[24px]">Every bean has a story.</h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed mb-[16px]">
              We source directly from small-batch farmers who share our commitment to the earth. It's not just about the flavor profile; it's about honoring the hands that nurtured the plant.
            </p>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              Our roasting process is an exercise in restraint, bringing out the inherent nuances of each origin without overpowering them.
            </p>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-[80px] md:py-[120px] px-[24px] bg-[#FDFBF7]">
        <div className="max-w-[800px] mx-auto text-center flex flex-col items-center">
          <Quote className="text-[#C46D53] mb-[24px]" size={32} />
          <p className="text-[24px] md:text-[32px] font-serif italic text-on-surface mb-[24px] leading-relaxed text-[#56423C]">
            "We believe in the slow, deliberate craft of making something truly worthwhile."
          </p>
          <span className="text-label-mono text-outline uppercase tracking-widest text-[#A8A092]">
            — E. THOMPSON
          </span>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-[80px] md:py-[120px] px-[24px] bg-[#F9F5EE]">
        <div className="max-w-[1000px] mx-auto text-center">
          <h2 className="text-h2 text-on-surface mb-[24px]">The space matters too.</h2>
          <p className="text-body-md text-on-surface-variant max-w-[800px] mx-auto leading-relaxed mb-[64px]">
            We designed Moth & Marigold to feel like an extension of your own living room. A place bathed in golden hour light and smelled constantly of roasted cardamom and fresh espresso. Natural materials, acoustic consideration, and deliberate lighting create an atmosphere of immediate calm.
          </p>
          
          <div className="aspect-[16/9] md:aspect-[21/9] w-full bg-white p-[8px] md:p-[16px] border border-[#DDD5C6] shadow-sm relative">
             <div className="relative w-full h-full">
               <Image src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600&auto=format&fit=crop" alt="Cafe Interior" fill className="object-cover" />
             </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-[80px] md:py-[120px] px-[24px] bg-[#FDFBF7]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-[64px]">
            <h2 className="text-h2 text-on-surface">Our Philosophy</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {/* Card 1 */}
            <div className="bg-white border border-[#DDD5C6] p-[40px] text-center flex flex-col items-center gap-[16px]">
               <Recycle className="text-[#C9A55A]" size={32} />
               <h3 className="text-h3 !text-[20px] text-on-surface">Zero Waste</h3>
               <p className="text-body-sm text-on-surface-variant">Composting all grounds and minimizing single-use plastics.</p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white border border-[#DDD5C6] p-[40px] text-center flex flex-col items-center gap-[16px]">
               <Users className="text-[#C9A55A]" size={32} />
               <h3 className="text-h3 !text-[20px] text-on-surface">Community First</h3>
               <p className="text-body-sm text-on-surface-variant">Hosting local artists and providing a safe space for all.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-[#DDD5C6] p-[40px] text-center flex flex-col items-center gap-[16px]">
               <HandHeart className="text-[#C9A55A]" size={32} />
               <h3 className="text-h3 !text-[20px] text-on-surface">Ethical Sourcing</h3>
               <p className="text-body-sm text-on-surface-variant">Paying above fair trade premiums directly to our farmers.</p>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-[#DDD5C6] p-[40px] text-center flex flex-col items-center gap-[16px]">
               <Leaf className="text-[#C9A55A]" size={32} />
               <h3 className="text-h3 !text-[20px] text-on-surface">Seasonal Focus</h3>
               <p className="text-body-sm text-on-surface-variant">Adapting our menu to what the earth provides right now.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[80px] md:py-[120px] px-[24px] text-center bg-[#F9F5EE]">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-[32px] md:text-display-md text-on-surface mb-[16px]">Come and say hello.</h2>
          <p className="text-body-md text-on-surface-variant mb-[40px]">
            We'd love to share a cup with you.
          </p>
          <Link
            href="/find-us"
            className="inline-block border border-[#DDD5C6] px-[40px] py-[16px] text-label-mono text-[12px] tracking-[0.15em] text-on-surface hover:bg-[#A84E32] hover:text-white hover:border-[#A84E32] transition-all duration-300"
          >
            FIND OUR LOCATIONS
          </Link>
        </div>
      </section>
    </div>
  );
}
