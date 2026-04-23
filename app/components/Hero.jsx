"use client";

import { motion } from "framer-motion";
import { Star, Sparkles, MessageCircle, ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8 pt-20 pb-16 overflow-hidden">
      {/* Soft Gradient Background - No heavy animations */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F5] via-white to-[#FFF0F0]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF5C7A]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FF8FA3]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-sm mb-8"
        >
          <Star className="w-4 h-4 text-[#FF5C7A] fill-[#FF5C7A]" />
          <span className="text-sm font-medium text-gray-700">
            ★ 4.9 (500+ reviews) • Delhi's #1
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6"
        >
          Naturally Pink Lips{" "}
          <span className="text-[#FF5C7A]">Every Morning</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8"
        >
          Korean Lip Blushing in Delhi. Semi-permanent, smudge-proof, and 
          completely natural-looking. Wake up flawless.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
            Book Free Consultation
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="flex items-center gap-2 px-8 py-4 rounded-xl border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-50 transition-all"
          >
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-gray-500"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FF5C7A]" />
            <span>500+ Transformations</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <span>1-2 Years Lasting</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <span>24hr Results</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}