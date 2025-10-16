"use client";

import React from "react";

const Features = () => {
  const features = [
    {
      title: "Engaging",
      description:
        "Creates warm, human-like conversations that keep users emotionally involved and comfortable sharing feelings.",
      icon: "💭",
      gradient: "from-purple-400 to-purple-600",
    },
    {
      title: "Companion",
      description:
        "Acts as a supportive companion that listens without judgment, offering empathy and daily mental check-ins.",
      icon: "🤝",
      gradient: "from-purple-500 to-purple-700",
    },
    {
      title: "Availability",
      description:
        "Accessible 24/7 via voice calls, ensuring users always have someone to talk to—anytime.",
      icon: "🕐",
      gradient: "from-purple-300 to-purple-500",
    },
    {
      title: "Judgement",
      description:
        "Provides a safe, non-judgmental space where users can freely express emotions without fear or stigma.",
      icon: "🛡️",
      gradient: "from-purple-600 to-purple-800",
    },
  ];

  return (
    <section className="relative min-h-screen w-full bg-white py-20 px-4 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-purple-500 to-purple-700 bg-clip-text text-transparent">
              EmoTalk
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience emotional support designed with empathy, understanding,
            and your mental wellness in mind.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl backdrop-blur-lg bg-white/20 border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 shadow-lg hover:shadow-xl"
            >
              {/* Glassmorphism background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl shadow-lg`}
                  >
                    {feature.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-black mb-4 group-hover:text-purple-700 transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-400/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Border glow effect */}
              <div className="absolute inset-0 rounded-3xl border border-purple-200/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 p-6 rounded-2xl backdrop-blur-lg bg-white/20 border border-white/30 shadow-lg">
            <div className="text-2xl">✨</div>
            <div>
              <p className="text-lg font-semibold text-black">
                Ready to start your emotional wellness journey?
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Join thousands who trust EmoTalk for their mental health support
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default Features;
