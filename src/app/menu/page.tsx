"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Info } from "lucide-react";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [isVegan, setIsVegan] = useState(false);
  const [isGF, setIsGF] = useState(false);

  const categories = ["ALL", "HOT DRINKS", "BRUNCH", "LIGHT BITES", "PASTRIES", "CAKES"];

  const menuItems = [
    {
      id: 1,
      category: "HOT DRINKS",
      title: "The Fog Latte",
      price: "£4.50",
      description: "Earl grey tea infused with vanilla bean syrup and perfectly steamed oat milk, dusted with dried blue cornflowers.",
      tags: ["V", "GF"],
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      category: "BRUNCH",
      title: "Wildflower Toast",
      price: "£9.00",
      description: "Thick cut sourdough generously spread with whipped ricotta, local honey, seasonal fruit, and hand-foraged edible blooms.",
      tags: ["V"],
      image: "https://images.unsplash.com/photo-1587138912237-635769df904c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8V2lsZGZsb3dlciUyMFRvYXN0fGVufDB8MHwwfHx8MA%3D%3D"
    },
    {
      id: 3,
      category: "PASTRIES",
      title: "Hawthorn Scone",
      price: "£4.20",
      description: "Baked daily with hawthorn berry jam and Cornish clotted cream. A true countryside classic.",
      tags: ["V"],
      image: "https://images.unsplash.com/photo-1688458296817-3f9c4fba4809?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fFBBU1RSSUVTfGVufDB8MHwwfHx8MA%3D%3D"
    }
  ];

  return (
    <div className="flex flex-col bg-[#FDFBF7]">
      {/* Header Section */}
      <section className="relative py-[120px] px-[24px] text-center bg-[#F9F5EE] overflow-hidden">
        {/* Abstract watermark shape (placeholder for logo) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#EEDCC7] opacity-40 blur-3xl rounded-full pointer-events-none"></div>
        <div className="relative z-10 max-w-[800px] mx-auto">
          <h1 className="text-display-lg text-on-surface mb-[16px]">The Menu</h1>
          <p className="text-quote-italic text-on-surface-variant text-[20px]">
            Thoughtfully crafted, seasonally inspired.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-y border-[#DDD5C6] bg-white sticky top-[80px] z-40">
        <div className="max-w-[1280px] mx-auto px-[24px] py-[16px] flex flex-col md:flex-row items-center justify-between gap-[16px]">
          <div className="flex flex-wrap items-center gap-[8px]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-[16px] py-[8px] text-label-mono text-[11px] tracking-widest border transition-colors ${activeCategory === cat
                  ? "bg-[#C46D53] text-white border-[#C46D53]"
                  : "border-[#DDD5C6] text-on-surface hover:border-[#C46D53] hover:text-[#C46D53]"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-[24px] text-label-mono text-[11px] tracking-widest text-on-surface">
            <label className="flex items-center gap-[8px] cursor-pointer">
              <input type="checkbox" checked={isVegan} onChange={(e) => setIsVegan(e.target.checked)} className="w-[14px] h-[14px] border-[#DDD5C6] accent-[#C46D53]" />
              VEGAN
            </label>
            <label className="flex items-center gap-[8px] cursor-pointer">
              <input type="checkbox" checked={isGF} onChange={(e) => setIsGF(e.target.checked)} className="w-[14px] h-[14px] border-[#DDD5C6] accent-[#C46D53]" />
              GLUTEN-FREE
            </label>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-[80px] px-[24px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {menuItems.filter(item => {
            const categoryMatch = activeCategory === "ALL" || item.category === activeCategory;
            const veganMatch = isVegan ? item.tags.includes("V") : true;
            const gfMatch = isGF ? item.tags.includes("GF") : true;
            return categoryMatch && veganMatch && gfMatch;
          }).map((item) => (
            <div key={item.id} className="bg-white border border-[#DDD5C6] flex flex-col group p-[8px]">
              <div className="aspect-[4/3] relative overflow-hidden bg-[#F9F5EE]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pt-[24px] px-[16px] pb-[16px] flex flex-col flex-1">
                <span className="text-[10px] uppercase tracking-widest text-[#A84E32] mb-[8px] font-semibold">
                  {item.category}
                </span>
                <div className="flex justify-between items-baseline mb-[12px]">
                  <h3 className="text-h2 !text-[24px] text-on-surface">{item.title}</h3>
                  <span className="text-label-mono text-on-surface-variant text-[12px]">{item.price}</span>
                </div>
                <p className="text-body-sm text-on-surface-variant mb-[24px] flex-1 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex gap-[8px]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#DDD5C6] text-on-surface-variant text-[10px] w-[24px] h-[24px] flex items-center justify-center rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Specials */}
      <section className="py-[120px] px-[24px] bg-[#EEDCC7]/20 border-y border-[#DDD5C6]/30">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-[64px]">
            <h2 className="text-display-md text-on-surface mb-[16px]">Daily Specials</h2>
            <p className="text-quote-italic text-on-surface-variant text-[18px]">Available until sold out.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
            {/* Special 1 */}
            <div className="bg-white border border-[#DDD5C6] flex flex-col sm:flex-row p-[12px] group">
              <div className="w-full sm:w-[240px] aspect-square relative overflow-hidden shrink-0 bg-[#1A1A1A]">
                <Image
                  src="https://images.unsplash.com/photo-1621236378699-8597faf6a176?q=80&w=800&auto=format&fit=crop"
                  alt="Midnight Tart"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
              </div>
              <div className="p-[32px] flex flex-col justify-center flex-1">
                <span className="text-[10px] uppercase tracking-widest text-[#C46D53] mb-[8px] font-semibold">
                  SPECIAL CAKE
                </span>
                <h3 className="text-h2 !text-[28px] text-on-surface mb-[12px]">Midnight Tart</h3>
                <p className="text-body-sm text-on-surface-variant mb-[24px] leading-relaxed">
                  Dark chocolate ganache in a rye pastry shell, finished with sea salt and espresso dust.
                </p>
                <span className="text-label-mono text-on-surface text-[12px]">£5.50</span>
              </div>
            </div>

            {/* Special 2 */}
            <div className="bg-white border border-[#DDD5C6] flex flex-col sm:flex-row p-[12px] group">
              <div className="w-full sm:w-[240px] aspect-square relative overflow-hidden shrink-0 bg-[#1A1A1A]">
                <Image
                  src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop"
                  alt="Forager's Broth"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
              </div>
              <div className="p-[32px] flex flex-col justify-center flex-1">
                <span className="text-[10px] uppercase tracking-widest text-[#C46D53] mb-[8px] font-semibold">
                  SPECIAL LUNCH
                </span>
                <h3 className="text-h2 !text-[28px] text-on-surface mb-[12px]">Forager's Broth</h3>
                <p className="text-body-sm text-on-surface-variant mb-[24px] leading-relaxed">
                  Wild mushroom and root vegetable clear broth served with warm rosemary focaccia.
                </p>
                <span className="text-label-mono text-on-surface text-[12px]">£7.00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Allergen Information */}
      <section className="py-[120px] px-[24px] bg-[#FDFBF7]">
        <div className="max-w-[700px] mx-auto border border-[#DDD5C6] bg-[#F9F5EE] p-[48px] text-center relative">
          <div className="w-[32px] h-[32px] bg-[#8B7355] text-white rounded-full flex items-center justify-center absolute top-[-16px] left-1/2 -translate-x-1/2">
            <Info size={16} />
          </div>
          <h3 className="text-h3 !text-[22px] text-on-surface mb-[16px] mt-[8px] font-semibold">Allergen Information</h3>
          <p className="text-body-sm text-on-surface-variant leading-[1.8]">
            Our kitchen handles nuts, dairy, and gluten. While we take utmost care, we cannot guarantee a completely allergen-free environment. Please speak to our staff about your dietary requirements before ordering.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#B65D41] py-[120px] px-[24px] text-center text-white">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-display-md mb-[16px] text-white">Join Us at the Table</h2>
          <p className="text-body-md text-white/90 mb-[40px] font-light">
            Experience our menu in the warmth of our dining room.
          </p>
          <Link
            href="/reservations"
            className="inline-block border border-white/50 px-[40px] py-[16px] text-label-mono text-[12px] tracking-[0.15em] hover:bg-white hover:text-[#B65D41] transition-all duration-300"
          >
            BOOK A TABLE
          </Link>
        </div>
      </section>
    </div>
  );
}
