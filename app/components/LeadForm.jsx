"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, User, CheckCircle, MessageCircle, Sparkles, ArrowRight, Clock, Star, Shield } from "lucide-react";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number");
      return;
    }

    if (phone.length < 10 || !/^\d+$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    setError("");
    setSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setSubmitting(false);
    setSuccess(true);
    setName("");
    setPhone("");

    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#FFF5F5] to-white">
      <div className="max-w-md mx-auto">
        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-3 mb-6"
        >
          <div className="flex items-center gap-1.5 text-sm text-gray-600">
            <Star className="w-4 h-4 text-[#FF5C7A] fill-[#FF5C7A]" />
            <span>500+ reviews</span>
          </div>
          <div className="w-px h-4 bg-gray-300" />
          <div className="flex items-center gap-1.5 text-sm text-gray-600">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>Safe & pain-free</span>
          </div>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 pt-8 pb-4 text-center border-b border-gray-100">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF5C7A]/10 rounded-full mb-4">
              <Clock className="w-3.5 h-3.5 text-[#FF5C7A]" />
              <span className="text-xs font-medium text-[#FF5C7A]">Limited Slots Available</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Free Consultation</h2>
            <p className="text-sm text-gray-500 mt-1">Get personalized advice & pricing</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF5C7A] focus:ring-2 focus:ring-[#FF5C7A]/20 transition-all text-gray-900 placeholder:text-sm placeholder:text-gray-400"
                placeholder="Full name"
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF5C7A] focus:ring-2 focus:ring-[#FF5C7A]/20 transition-all text-gray-900 placeholder:text-sm placeholder:text-gray-400"
                placeholder="WhatsApp number"
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-xs flex items-center gap-1"
              >
                <span>⚠️</span> {error}
              </motion.p>
            )}

            {success && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-green-600 text-xs flex items-center gap-2 bg-green-50 p-2 rounded-lg"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                Booking confirmed! We'll call you within 30 mins.
              </motion.p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#FF5C7A] text-white py-2.5 rounded-lg font-medium hover:bg-[#ff3b5c] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
            >
              {submitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Book Free Consultation
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-gray-400">or</span>
              </div>
            </div>

            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="flex items-center justify-center gap-2 w-full py-2.5 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-all text-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              Chat on WhatsApp
            </a>

            <p className="text-center text-xs text-gray-400 pt-2">
              🔒 Your info is safe. No spam. Response within 30 mins.
            </p>
          </form>
        </motion.div>

        {/* Urgency Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-xs text-gray-400 mt-4"
        >
          ⚡ Only 5 slots remaining this week
        </motion.p>
      </div>
    </section>
  );
}