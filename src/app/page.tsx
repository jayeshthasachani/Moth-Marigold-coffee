"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Hero Section Animations
    const tl = gsap.timeline();
    tl.fromTo(
      ".hero-text span",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
    );
    tl.fromTo(
      ".hero-sub",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.6"
    );
    tl.fromTo(
      ".hero-buttons",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.6"
    );

    // Scroll Animations
    gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>(".reveal-stagger").forEach((container) => {
      const items = container.querySelectorAll(".reveal-item");
      gsap.fromTo(
        items,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
          },
        }
      );
    });

    // Parallax on image
    gsap.to(".parallax-bg", {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: ".parallax-container",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, { scope: containerRef });

  return (
    <div className="flex flex-col" ref={containerRef}>
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-80px)] grid grid-cols-1 md:grid-cols-2 relative">
        <div className="px-[24px] md:pl-[max(24px,calc((100vw-1280px)/2))] pt-[120px] pb-[80px] flex flex-col justify-center">
          <div className="max-w-[480px]">
            <span className="hero-sub text-label-mono text-outline uppercase tracking-widest mb-[24px] block">
              Moth & Marigold
            </span>
            <h1 className="hero-text text-[40px] md:text-display-xl leading-tight text-on-surface mb-[24px] overflow-hidden">
              <span className="block italic font-light">Slow mornings,</span>
              <span className="block font-semibold">made with care.</span>
            </h1>
            <p className="hero-sub text-body-lg text-on-surface-variant mb-[48px]">
              A curated space for specialty coffee, slow-fermented bakes, and
              moments of unhurried intentionality.
            </p>
            <div className="hero-buttons flex flex-wrap items-center gap-[16px]">
              <Link
                href="/menu"
                className="bg-primary text-on-primary px-[32px] py-[16px] text-body-sm tracking-[0.05em] uppercase hover:bg-[#A84E32] transition-colors duration-300 w-full sm:w-auto text-center"
              >
                EXPLORE THE MENU
              </Link>
              <Link
                href="/our-story"
                className="border border-outline text-on-surface px-[32px] py-[16px] text-body-sm tracking-[0.05em] uppercase hover:bg-surface-dim transition-colors duration-300 w-full sm:w-auto text-center"
              >
                OUR STORY
              </Link>
            </div>
            
            <div className="hero-sub mt-[80px] flex items-center gap-[16px] text-label-mono text-outline">
              <span className="w-[40px] h-[1px] bg-outline"></span>
              SCROLL TO EXPLORE
            </div>
          </div>
        </div>
        
        <div className="relative h-[50vh] md:h-auto overflow-hidden">
          <div className="absolute inset-0 bg-[#33302a]">
            <Image src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1600&auto=format&fit=crop" alt="Coffee machine" fill className="object-cover" priority />
            {/* Adding a subtle gradient overlay to match the dark moody image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Story Preview Section */}
      <section className="py-[80px] md:py-[120px] px-[24px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[80px] md:gap-[120px] items-center">
          <div className="relative h-[400px] md:h-[600px] reveal-up parallax-container">
             <div className="w-4/5 h-4/5 bg-[#e0d9d1] rounded-[12px] absolute top-0 left-0 overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1200&auto=format&fit=crop" alt="Coffee cups" fill className="object-cover scale-[1.2] parallax-bg" />
                <div className="absolute inset-0 bg-[#48654c]/20"></div>
             </div>
             
             {/* Overlay card */}
             <div className="absolute bottom-[-20px] md:bottom-0 right-0 w-[90%] md:w-2/3 bg-[#f5ede4] p-[24px] md:p-[40px] shadow-sm z-10 rounded-[12px] border border-[#DDD5C6]">
               <p className="text-quote-italic text-on-surface text-center">
                 "A sanctuary for the senses."
               </p>
             </div>
          </div>
          
          <div className="max-w-[480px] reveal-up">
            <span className="text-label-mono text-outline uppercase tracking-widest mb-[24px] block">
              OUR PHILOSOPHY
            </span>
            <h2 className="text-h2 text-on-surface mb-[24px]">
              A little café with a big soul.
            </h2>
            <p className="text-body-md text-on-surface-variant mb-[32px]">
              We believe that the best things take time. From the careful sourcing
              of our beans to the slow proofing of our dough, every element of
              Moth & Marigold is designed to encourage a momentary pause in your day.
            </p>
            <Link
              href="/our-story"
              className="text-body-sm text-primary uppercase tracking-[0.05em] flex items-center gap-[8px] hover:text-[#A84E32] transition-colors"
            >
              READ OUR STORY <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Provisions Section */}
      <section className="py-[120px] px-[24px] bg-[#faf2ea]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex justify-between items-end mb-[64px] reveal-up">
            <div>
              <span className="text-label-mono text-outline uppercase tracking-widest mb-[16px] block">
                OUR OFFERINGS
              </span>
              <h2 className="text-h2 text-on-surface">Curated Provisions</h2>
            </div>
            <Link
              href="/menu"
              className="text-body-sm text-on-surface-variant uppercase tracking-[0.05em] flex items-center gap-[8px] hover:text-on-surface transition-colors"
            >
              VIEW FULL MENU <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px] reveal-stagger">
            {/* Card 1 */}
            <div className="flex flex-col group reveal-item">
              <div className="aspect-[4/5] bg-[#e0d9d1] mb-[24px] rounded-[12px] overflow-hidden">
                <div className="w-full h-full relative transition-transform duration-700 group-hover:scale-105">
                  <Image src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?q=80&w=800&auto=format&fit=crop" alt="Pour over coffee" fill className="object-cover" />
                </div>
              </div>
              <span className="text-label-mono bg-[#c7e8c8] text-[#4c6a50] px-[8px] py-[4px] self-start mb-[12px]">
                COFFEE
              </span>
              <h3 className="text-h2 !text-[24px] text-on-surface mb-[8px]">
                Specialty Roasts
              </h3>
              <p className="text-body-md text-on-surface-variant">
                Sourced sustainably, roasted lightly, brewed precisely.
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col group reveal-item">
              <div className="aspect-[4/5] bg-[#e0d9d1] mb-[24px] rounded-[12px] overflow-hidden">
                <div className="w-full h-full relative transition-transform duration-700 group-hover:scale-105">
                  <Image src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop" alt="Brunch plate" fill className="object-cover" />
                </div>
              </div>
              <span className="text-label-mono bg-[#ffdea0] text-[#5c4300] px-[8px] py-[4px] self-start mb-[12px]">
                BRUNCH
              </span>
              <h3 className="text-h2 !text-[24px] text-on-surface mb-[8px]">
                Seasonal Plates
              </h3>
              <p className="text-body-md text-on-surface-variant">
                Simple ingredients, elevated through thoughtful preparation.
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col group reveal-item">
              <div className="aspect-[4/5] bg-[#e0d9d1] mb-[24px] rounded-[12px] overflow-hidden">
                <div className="w-full h-full relative transition-transform duration-700 group-hover:scale-105">
                  <Image src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop" alt="Pastries" fill className="object-cover" />
                </div>
              </div>
              <span className="text-label-mono bg-[#ffdbd0] text-[#7e2c0e] px-[8px] py-[4px] self-start mb-[12px]">
                BAKES
              </span>
              <h3 className="text-h2 !text-[24px] text-on-surface mb-[8px]">
                Morning Pastries
              </h3>
              <p className="text-body-md text-on-surface-variant">
                Laminated doughs and slow-fermented breads, baked daily.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full width image banner */}
      <section className="h-[40vh] md:h-[60vh] relative flex items-center justify-center overflow-hidden parallax-container">
        <Image src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop" alt="Cafe interior" fill className="object-cover parallax-bg scale-[1.2]" />
        <div className="absolute inset-0 bg-[#56423c]/40"></div>
        <div className="relative z-10 text-center text-[#ffffff] reveal-up">
          <h2 className="text-h1 mb-[16px]">Open Monday to Sunday</h2>
          <p className="text-body-sm tracking-widest uppercase">8am - 4pm</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-[120px] px-[24px] bg-[#f5ede4]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-[40px] reveal-stagger">
          {/* T1 */}
          <div className="bg-[#FDFAF5] p-[40px] border border-[#DDD5C6] reveal-item">
            <div className="text-[#C9A55A] mb-[24px] tracking-widest text-[12px]">★★★★★</div>
            <p className="text-quote-italic text-on-surface mb-[32px]">
              "The perfect spot to lose track of time. The pour-over is exceptional,
              and the atmosphere feels like a quiet sigh of relief."
            </p>
            <p className="text-label-mono text-outline uppercase">— E. THOMPSON</p>
          </div>

          {/* T2 */}
          <div className="bg-[#FDFAF5] p-[40px] border border-[#DDD5C6] reveal-item">
            <div className="text-[#C9A55A] mb-[24px] tracking-widest text-[12px]">★★★★★</div>
            <p className="text-quote-italic text-on-surface mb-[32px]">
              "Their sourdough is life-changing. I come every Sunday morning just for
              a loaf and a flat white. A true neighborhood gem."
            </p>
            <p className="text-label-mono text-outline uppercase">— J. DAVIES</p>
          </div>

          {/* T3 */}
          <div className="bg-[#FDFAF5] p-[40px] border border-[#DDD5C6] reveal-item">
            <div className="text-[#C9A55A] mb-[24px] tracking-widest text-[12px]">★★★★★</div>
            <p className="text-quote-italic text-on-surface mb-[32px]">
              "A masterclass in restraint and quality. No fuss, just brilliant
              coffee and a genuinely calm environment to work from."
            </p>
            <p className="text-label-mono text-outline uppercase">— M. WRIGHT</p>
          </div>
        </div>
      </section>
    </div>
  );
}
