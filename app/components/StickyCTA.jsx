"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Calendar, X, ChevronUp } from "lucide-react";

export default function StickyCTA() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#FF5C7A] text-white rounded-full shadow-lg flex items-center justify-center md:hidden"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>

      {/* Desktop Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col gap-3">
        <motion.a
          whileHover={{ scale: 1.05 }}
          href="https://wa.me/91XXXXXXXXXX"
          className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg"
        >
          <MessageCircle className="w-5 h-5" />
        </motion.a>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => window.open("tel:+91XXXXXXXXXX")}
          className="w-12 h-12 bg-gray-800 text-white rounded-full flex items-center justify-center shadow-lg"
        >
          <Phone className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Bottom Sheet Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-xl md:hidden"
            >
              <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Book Your Slot</h3>
                  <button onClick={() => setIsOpen(false)} className="p-1">
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://wa.me/91XXXXXXXXXX"
                    className="flex items-center gap-3 w-full p-4 bg-[#25D366]/10 rounded-xl border border-[#25D366]/20"
                  >
                    <MessageCircle className="w-6 h-6 text-[#25D366]" />
                    <div className="flex-1 text-left">
                      <p className="font-medium">WhatsApp</p>
                      <p className="text-xs text-gray-500">Fastest response</p>
                    </div>
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  </a>

                  <button
                    onClick={() => window.open("tel:+91XXXXXXXXXX")}
                    className="flex items-center gap-3 w-full p-4 bg-gray-50 rounded-xl border border-gray-100"
                  >
                    <Phone className="w-6 h-6 text-gray-600" />
                    <div className="flex-1 text-left">
                      <p className="font-medium">Call Now</p>
                      <p className="text-xs text-gray-500">Instant booking</p>
                    </div>
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  </button>

                  <button className="w-full btn-primary flex items-center justify-center gap-2 mt-2">
                    <Calendar className="w-4 h-4" />
                    Book Online
                  </button>
                </div>

                <p className="text-center text-xs text-gray-400 mt-4">
                  Response within 30 minutes
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}