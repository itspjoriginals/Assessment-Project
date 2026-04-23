"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const results = [
  { before: "/before1.png", after: "/after1.png" },
  { before: "/before2.png", after: "/after2.png" },
  { before: "/before3.png", after: "/after3.png" },
];

export default function BeforeAfter() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/80 to-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-pink-500 uppercase tracking-wide">
            ✨ Real Results
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mt-4 mb-6 drop-shadow-md">
            Before & After
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            See the transformation that 500+ Delhi women trust
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              {/* ✅ FIX 2: Fixed height container */}
              <div className="glass-premium rounded-3xl overflow-hidden shadow-luxury hover:shadow-glow group-hover:-translate-y-2 transition-all duration-500 h-[420px]">
                <div className="grid grid-cols-2 h-full gap-0">
                  {/* Before */}
                  <div className="relative flex-1 group-hover:brightness-75 transition-all duration-500">
                    <div className="absolute top-4 left-4 z-20 bg-black/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-2xl">
                      <span className="text-white text-xs font-bold uppercase tracking-wide flex items-center gap-1">
                        Before
                      </span>
                    </div>
                    {/* ✅ FIX: Explicit height + sizes */}
                    <Image
                      src={result.before}
                      alt="Before lip blushing transformation"
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="object-cover rounded-l-3xl group-hover:scale-110 transition-transform duration-700"
                      priority={index === 0}
                    />
                  </div>
                  
                  {/* After */}
                  <div className="relative flex-1 group-hover:brightness-110 transition-all duration-500">
                    <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-pink-500 to-rose-500/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-2xl shadow-pink-500/30">
                      <span className="text-white text-xs font-bold uppercase tracking-wide flex items-center gap-1">
                        After ✨
                      </span>
                    </div>
                    {/* ✅ FIX: Explicit height + sizes */}
                    <Image
                      src={result.after}
                      alt="After lip blushing transformation"
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="object-cover rounded-r-3xl group-hover:scale-110 transition-transform duration-700"
                      priority={index === 0}
                    />
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}