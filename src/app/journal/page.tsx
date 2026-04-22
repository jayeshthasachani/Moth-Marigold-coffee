"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Journal() {
  const [activeCategory, setActiveCategory] = useState("ALL STORIES");

  const categories = ["ALL STORIES", "BEHIND THE SCENES", "BREWING GUIDES", "MINDFUL SPACES"];

  const articles = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?q=80&w=800&auto=format&fit=crop",
      badge: "FARMER STORIES",
      title: "The Art of the Roast with Origin Farms",
      excerpt: "A journey into the hills of Colombia to meet the family behind our house blend.",
      date: "OCT 08, 2026"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
      badge: "BREWING GUIDES",
      title: "Perfecting the Morning Pour Over",
      excerpt: "A step-by-step guide to achieving cafe-quality clarity at home.",
      date: "SEPT 2, 2026"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800&auto=format&fit=crop",
      badge: "BEHIND THE SCENES",
      title: "Sourcing Local: The Forager's Tale",
      excerpt: "Following our head chef through the ancient woodlands of Kent.",
      date: "AUG 28, 2026"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
      badge: "MINDFUL SPACES",
      title: "Designing a Space for Pause",
      excerpt: "The architecture and intentions behind the tactile surfaces of our dining room.",
      date: "AUG 15, 2026"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
      badge: "RECIPES & BAKES",
      title: "The Patience of Sourdough",
      excerpt: "Meet the heritage bakery providing our daily loaves using a 50-year-old starter.",
      date: "JUL 30, 2026"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?q=80&w=800&auto=format&fit=crop",
      badge: "BREWING GUIDES",
      title: "Understanding Matcha Grades",
      excerpt: "Demystifying ceremonial versus culinary grades for your afternoon ritual.",
      date: "JUL 12, 2026"
    }
  ];

  return (
    <div className="flex flex-col bg-[#FDFBF7]">
      {/* Header Section */}
      <section className="relative py-[120px] px-[24px] text-center bg-[#F9F5EE] overflow-hidden">
        {/* Abstract leaf watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#EEDCC7] opacity-20 blur-3xl rounded-full pointer-events-none"></div>
        <div className="relative z-10 max-w-[800px] mx-auto">
          <h1 className="text-display-lg text-on-surface mb-[16px]">The Journal</h1>
          <p className="text-quote-italic text-on-surface-variant text-[20px] max-w-[600px] mx-auto">
            Stories of unhurried intentionality, slow living, and our seasonal offerings.
          </p>
        </div>
      </section>

      <section className="px-[24px] py-[64px] bg-[#FDFBF7]">
        <div className="max-w-[1000px] mx-auto">

          {/* Featured Post */}
          <div className="mb-[120px]">
            <div className="aspect-[21/9] relative bg-white border border-[#DDD5C6] p-[12px] mb-[40px] group cursor-pointer overflow-hidden">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1760306050107-050a2d96c499?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNhZmUlMjBqb3VybmFsfGVufDB8MHwwfHx8MA%3D%3D"
                  alt="Featured post"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
              <div className="absolute top-[32px] left-[32px] bg-white/90 backdrop-blur-sm px-[16px] py-[8px] border border-[#DDD5C6]">
                <span className="text-label-mono text-[10px] tracking-widest text-on-surface">BEHIND THE SCENES</span>
              </div>
            </div>

            <div className="text-center max-w-[700px] mx-auto">
              <span className="text-[10px] tracking-widest text-on-surface-variant uppercase mb-[16px] block">OCTOBER 14, 2026</span>
              <h2 className="text-h1 !text-[36px] text-on-surface mb-[24px] cursor-pointer hover:text-[#A84E32] transition-colors">
                Embracing Autumn: Our October Menu Update
              </h2>
              <p className="text-body-md text-on-surface-variant leading-relaxed mb-[32px]">
                As the leaves turn and the air chills, we find comfort in earthy roots and warming spices. Discover the inspiration behind our new seasonal offerings.
              </p>
              <Link href="#" className="inline-flex items-center gap-[8px] text-[11px] tracking-widest uppercase text-[#C46D53] hover:text-[#A84E32] transition-colors font-semibold">
                READ STORY <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-[32px] mb-[64px] border-b border-[#DDD5C6] pb-[16px]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[11px] tracking-widest uppercase pb-[16px] -mb-[17px] transition-colors ${activeCategory === cat
                    ? "text-[#A84E32] border-b-2 border-[#A84E32] font-semibold"
                    : "text-on-surface-variant border-b-2 border-transparent hover:text-on-surface"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px] mb-[64px]">
            {articles.map((article) => (
              <div key={article.id} className="flex flex-col group cursor-pointer">
                <div className="aspect-[4/3] bg-white border border-[#DDD5C6] p-[8px] mb-[24px] overflow-hidden">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="mb-[12px]">
                  <span className="bg-[#EEDCC7]/30 text-[#A84E32] px-[12px] py-[4px] text-[9px] tracking-widest uppercase rounded-sm">
                    {article.badge}
                  </span>
                </div>
                <h3 className="text-h2 !text-[22px] text-on-surface mb-[12px] group-hover:text-[#A84E32] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-body-sm text-on-surface-variant mb-[24px] flex-1 line-clamp-3">
                  {article.excerpt}
                </p>
                <span className="text-[10px] tracking-widest text-on-surface-variant uppercase block border-t border-[#DDD5C6]/30 pt-[16px]">
                  {article.date}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="inline-block border border-[#DDD5C6] px-[40px] py-[16px] text-label-mono text-[11px] tracking-[0.15em] text-on-surface hover:bg-[#F9F5EE] transition-colors">
              LOAD MORE STORIES
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-[120px] px-[24px] bg-[#F9F5EE] border-t border-[#DDD5C6]">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-display-md text-on-surface mb-[16px]">Enjoy reading this?</h2>
          <p className="text-body-md text-on-surface-variant mb-[40px] leading-relaxed">
            Subscribe to our monthly gazette for tales of our suppliers, seasonal recipes, and musings on slow living.
          </p>
          <form className="flex flex-col sm:flex-row gap-[16px]">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 border border-[#DDD5C6] bg-white px-[24px] py-[16px] text-body-sm outline-none focus:border-[#A84E32] transition-colors"
              required
            />
            <button
              type="submit"
              className="bg-[#C46D53] text-white px-[40px] py-[16px] text-label-mono text-[11px] tracking-[0.15em] hover:bg-[#A84E32] transition-colors shrink-0"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
