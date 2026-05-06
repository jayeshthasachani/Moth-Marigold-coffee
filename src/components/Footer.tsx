"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Footer() {
  return (
    <footer className="bg-[#1A1814] text-[#F9F5EE] pt-[80px] md:pt-[120px] pb-[40px] px-[24px]">
      <motion.div 
        className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-[64px]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {/* Column 1 */}
        <motion.div variants={itemVariants} className="flex flex-col gap-[16px]">
          <h3 className="text-h2 !text-[24px] font-serif tracking-wide">Moth & Marigold</h3>
          <p className="text-body-md opacity-70 max-w-[250px] leading-relaxed">
            A space for unhurried moments and mindfully sourced coffee.
          </p>
        </motion.div>

        {/* Column 2 */}
        <motion.div variants={itemVariants} className="flex flex-col gap-[16px]">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em]">Explore</h4>
          <nav className="flex flex-col gap-[12px] opacity-70">
            <Link href="/menu" className="text-body-md hover:opacity-100 transition-opacity">Menu</Link>
            <Link href="/our-story" className="text-body-md hover:opacity-100 transition-opacity">Our Story</Link>
            <Link href="/journal" className="text-body-md hover:opacity-100 transition-opacity">Journal</Link>
          </nav>
        </motion.div>

        {/* Column 3 */}
        <motion.div variants={itemVariants} className="flex flex-col gap-[16px]">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em]">Visit Us</h4>
          <div className="flex flex-col gap-[12px] opacity-70 text-body-md leading-relaxed">
            <p>124 Botany Road<br/>London, E2 7FR</p>
            <p>Mon - Sun: 8am - 4pm</p>
          </div>
        </motion.div>

        {/* Column 4 */}
        <motion.div variants={itemVariants} className="flex flex-col gap-[16px]">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em]">Newsletter</h4>
          <p className="text-body-md opacity-70">Join us for news and events.</p>
          <form className="relative mt-[8px]">
            <input
              type="email"
              placeholder="Your email"
              className="w-full bg-transparent border-b border-[#F9F5EE]/30 py-[8px] text-body-md outline-none focus:border-[#F9F5EE] transition-colors placeholder:text-[#F9F5EE]/30"
            />
            <button
              type="submit"
              className="absolute right-0 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
            >
              <ArrowRight size={16} />
            </button>
          </form>
        </motion.div>
      </motion.div>
      
      <motion.div 
        className="max-w-[1280px] mx-auto mt-[80px] md:mt-[120px] pt-[24px] border-t border-[#F9F5EE]/10 flex flex-col md:flex-row items-center justify-between text-[12px] text-[#F9F5EE]/60 gap-[16px] md:gap-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-[16px]">
          <div className="w-[32px] h-[32px] rounded-full bg-black flex items-center justify-center border border-[#F9F5EE]/20 shadow-sm">
            <span className="font-serif text-[#F9F5EE] text-[14px]">N</span>
          </div>
          <p>© 2026 Moth & Marigold. All Rights Reserved.</p>
        </div>
        <div className="flex gap-[24px] mt-[16px] md:mt-0 font-medium">
          <Link href="/privacy" className="hover:text-[#F9F5EE] transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[#F9F5EE] transition-colors">Terms of Service</Link>
        </div>
      </motion.div>
    </footer>
  );
}
