import React, { useEffect, useState } from "react";
import { ArrowRight, Play, Star, Award, CheckCircle, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { WritingText } from "./WritingText";

const fadeIn = (direction: "left" | "right" | "up" = "up", delay = 0) => {
  const distance = 80;
  return {
    hidden: {
      opacity: 0,
      x: direction === "left" ? -distance : direction === "right" ? distance : 0,
      y: direction === "up" ? distance : direction === "down" ? -distance : 0,
    },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.8, delay, ease: "easeOut" },
    },
  };
};

const Hero: React.FC = () => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setShouldAnimate(true), 5600);
    return () => clearTimeout(timer);
  }, []);

  const handleJourneyClick = () => {
    if (!user) navigate("/login");
    else navigate("/personalized-sessions");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-purple-50">
      {/* Floating gradient blobs */}
      <motion.div
        className="hidden sm:block absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-teal-300 to-transparent rounded-full opacity-50"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hidden sm:block absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-br from-purple-300 to-transparent rounded-full opacity-40"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={fadeIn("left", 0.2)}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            {/* Trust Badge */}
            <motion.div
              variants={fadeIn("up", 0.3)}
              className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-sm"
            >
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">Trusted by 1,000+ Users</span>
              <Award className="h-4 w-4 text-teal-600" />
            </motion.div>

            {/* Heading */}
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-x-4 justify-center lg:justify-start">
                {shouldAnimate ? (
                  <>
                    <WritingText
                      className="text-4xl lg:text-6xl font-bold text-gray-900"
                      text="Harmony of"
                      spacing={9}
                    />
                    <motion.span
                      className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 0.5 }}
                    >
                      Mind
                    </motion.span>
                  </>
                ) : (
                  <>
                    <span className="text-4xl lg:text-6xl font-bold text-gray-900">Harmony of</span>
                    <span className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">
                      Mind
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Subtitle */}
            <motion.p
              variants={fadeIn("up", 0.4)}
              className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Blending Ancient Wisdom with Modern Science for Complete Mental Wellness
            </motion.p>

            {/* Features */}
            <motion.div
              variants={fadeIn("up", 0.5)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
            >
              {[
                "AI-Powered Emotional Healing",
                "Ancient Wisdom Integration",
                "Real-time Mood Detection",
                "24/7 Emergency Support",
              ].map((feature, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-teal-600" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeIn("up", 0.6)}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <button
                onClick={handleJourneyClick}
                className="group bg-gradient-to-r from-teal-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Start Your Healing Journey</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group bg-white text-gray-700 px-8 py-4 rounded-full font-semibold border-2 border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 flex items-center space-x-2">
                <Play className="h-5 w-5 text-teal-600" />
                <span>Watch Demo</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="relative max-w-sm mx-auto lg:max-w-none"
          >
            <div className="relative bg-gradient-to-br from-teal-100 to-purple-100 rounded-3xl p-6 shadow-2xl">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                {/* Card Header */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">AI Wellness Companion</h3>
                  <p className="text-gray-600 text-sm">
                    Personalized guidance combining Bhagavad Gita wisdom with modern therapy
                  </p>
                </div>

                {/* Chat preview */}
                <div className="space-y-3">
                  <div className="bg-gray-100 rounded-lg p-3 text-sm text-gray-700">
                    "I'm feeling overwhelmed with work stress..."
                  </div>
                  <div className="bg-gradient-to-r from-teal-600 to-purple-600 text-white rounded-lg p-3 text-sm ml-4">
                    "Let's explore this together. As the Gita teaches us about finding balance..."
                  </div>
                </div>

                {/* Mood Indicators */}
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500">Mood Detected: Stressed</div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating icons */}
            <motion.div
              className="hidden sm:block absolute -top-6 -right-6 bg-white rounded-full p-4 shadow-lg"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              🧘
            </motion.div>
            <motion.div
              className="hidden sm:block absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              ✨
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
