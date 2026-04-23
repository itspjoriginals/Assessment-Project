"use client";

import { motion } from "framer-motion";
import { Heart, Clock, Sparkles, Shield } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Natural Pink Tint",
    description: "Perfect rosy lips that look naturally yours, never overdone",
  },
  {
    icon: Clock,
    title: "24 Hour Results",
    description: "Wake up to perfect lips - no daily lipstick needed",
  },
  {
    icon: Sparkles,
    title: "Lasts 1-2 Years",
    description: "Semi-permanent beauty that saves you time and money",
  },
  {
    icon: Shield,
    title: "Pain-Free & Safe",
    description: "Premium numbing cream and sterile Korean techniques",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Korean Lip Blushing?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The premium solution for naturally beautiful lips
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-premium p-6 text-center"
              >
                <div className="w-14 h-14 bg-[#FF5C7A]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-[#FF5C7A]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-500 text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}