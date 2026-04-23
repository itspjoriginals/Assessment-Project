"use client";

import { motion } from "framer-motion";
import { UserCheck, Palette, Shield, Sparkles, Heart, Clock } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Free Consultation",
    description: "Personalized assessment to understand your goals and natural lip shape",
    duration: "15 mins",
    icon: UserCheck,
    color: "from-blue-500 to-sky-500",
  },
  {
    number: "02",
    title: "Custom Shade Match",
    description: "Find your perfect pink tone from our premium Korean pigment collection",
    duration: "10 mins",
    icon: Palette,
    color: "from-pink-500 to-rose-500",
  },
  {
    number: "03",
    title: "Premium Numbing",
    description: "Pain-free experience with medical-grade topical anesthetic",
    duration: "20 mins",
    icon: Shield,
    color: "from-emerald-500 to-teal-500",
  },
  {
    number: "04",
    title: "Precision Pigmentation",
    description: "Korean micro-pigmentation technique for natural, symmetrical results",
    duration: "40 mins",
    icon: Sparkles,
    color: "from-purple-500 to-violet-600",
  },
  {
    number: "05",
    title: "Aftercare & Reveal",
    description: "Complete healing guide and follow-up to ensure perfect results",
    duration: "5 mins",
    icon: Heart,
    color: "from-rose-500 to-pink-600",
  },
];

export default function Procedure() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#FFF5F5]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF5C7A]/10 rounded-full mb-4"
          >
            <Clock className="w-4 h-4 text-[#FF5C7A]" />
            <span className="text-sm font-medium text-[#FF5C7A]">Simple 5-Step Process</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Your Journey to{" "}
            <span className="bg-gradient-to-r from-[#FF5C7A] to-[#FF8FA3] bg-clip-text text-transparent">
              Perfect Lips
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Complete transformation in under 90 minutes with our Korean beauty protocol
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                {/* Card */}
                <div className="relative bg-white rounded-2xl p-6 shadow-premium hover:shadow-xl transition-all duration-300 h-full border border-gray-100">
                  {/* Gradient Border Effect on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm`} />
                  
                  {/* Icon Container */}
                  <div className={`relative w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full shadow-md flex items-center justify-center border-2 border-gray-100">
                      <span className="text-xs font-bold text-[#FF5C7A]">{step.number}</span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>
                  
                  {/* Duration Badge */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{step.duration}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Total Time Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-premium border border-gray-100">
            <div className="w-2 h-2 bg-[#FF5C7A] rounded-full animate-pulse" />
            <span className="text-sm text-gray-600">
              Total treatment time: <span className="font-semibold text-gray-900">90 minutes</span>
            </span>
            <div className="w-2 h-2 bg-[#FF5C7A] rounded-full animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}