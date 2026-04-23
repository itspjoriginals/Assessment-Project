"use client";

import { motion } from "framer-motion";
import { Check, Crown, Zap } from "lucide-react";

const plans = [
  {
    name: "Premium",
    price: "₹7,999",
    originalPrice: "₹9,999",
    description: "Perfect for first-timers",
    features: [
      "Natural pink shade matching",
      "Advanced symmetry correction",
      "18 months duration",
      "Free touch-up (3 months)",
      "Priority booking",
    ],
    popular: false,
    buttonText: "Book Premium",
  },
  {
    name: "VIP Experience",
    price: "₹12,999",
    originalPrice: "₹15,999",
    description: "The ultimate transformation",
    features: [
      "Signature Korean technique",
      "Perfect symmetry guarantee",
      "2 years duration",
      "2 Free touch-ups",
      "VIP home service available",
      "Personal beauty consultant",
    ],
    popular: true,
    buttonText: "Book VIP",
  },
];

export default function Pricing() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f7f7f7]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-[#FF5C7A] uppercase tracking-wide">
            Investment
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            No hidden fees. Free consultation included with every package.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl overflow-hidden ${
                plan.popular
                  ? "ring-2 ring-[#FF5C7A] shadow-xl"
                  : "border border-gray-200 shadow-premium"
              } bg-white`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-[#FF5C7A] text-white px-3 py-1 text-sm font-medium rounded-bl-xl">
                  Most Popular
                </div>
              )}

              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{plan.description}</p>
                
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-400 line-through ml-2">{plan.originalPrice}</span>
                  <span className="text-gray-500 text-sm ml-2">/ once</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-600">
                      <Check className="w-5 h-5 text-[#FF5C7A] flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full btn-primary flex items-center justify-center gap-2">
                  {plan.buttonText}
                  <Zap className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            ⚡ Limited slots available this month • Book now to secure your date
          </p>
        </div>
      </div>
    </section>
  );
}