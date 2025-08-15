import React from "react";
import { motion } from "framer-motion";
import { Brain, Music, Palette, Zap } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Services: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const services = [
    {
      icon: Brain,
      title: "AI-Powered Emotional Healing",
      description:
        "Personalized chatbot combining Bhagavad Gita wisdom with modern therapeutic techniques",
      features: [
        "Real-time mood detection",
        "Emergency support alerts",
        "Personalized guidance",
      ],
      color: "from-indigo-500 via-purple-500 to-pink-500",
    },
    {
      icon: Palette,
      title: "Creative Healing Modules",
      description:
        "Express and process emotions through interactive creative activities",
      features: ["Haiku therapy games", "Digital calligraphy", "Storytelling journeys"],
      color: "from-fuchsia-500 via-rose-500 to-orange-400",
    },
    {
      icon: Music,
      title: "Healing Frequencies",
      description:
        "Scientifically tuned meditation music and binaural beats for wellness",
      features: ["432Hz healing tones", "Guided meditation", "Sleep enhancement"],
      color: "from-emerald-400 via-teal-500 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Energy Practices",
      description: "Ancient Qigong and Nei Dan practices adapted for modern life",
      features: ["Guided energy flow", "Breathing techniques", "Chakra balancing"],
      color: "from-amber-400 via-orange-500 to-red-500",
    },
  ];

  const featuresList = [
    { icon: "💬", title: "Zenchat", desc: "AI-powered chat for emotional healing and support.", path: "/zenchat" },
    { icon: "🧘‍♂️", title: "Guided Meditation", desc: "Personalized meditation sessions for relaxation and mindfulness.", path: "/guided-meditation" },
    { icon: "🎵", title: "Sound Healing", desc: "Healing frequencies and binaural beats for wellness.", path: "/sound-healing" },
    { icon: "🛒", title: "Marketplace", desc: "Discover wellness products and services.", path: "/marketplace" },
    { icon: "💬", title: "Discussion Rooms", desc: "Join community rooms for open discussions and support.", path: "/discussion-rooms" },
    { icon: "🎉", title: "Events", desc: "Participate in wellness events and workshops.", path: "/events" },
    { icon: "🧑‍💼", title: "Personalized Sessions", desc: "Book one-on-one sessions tailored to your needs.", path: "/sessions" },
  ];

  const handleServiceClick = (e: React.MouseEvent, path?: string) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
    } else if (path) {
      navigate(path);
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Personalized Wellness{" "}
            <span className="bg-gradient-to-r from-teal-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the perfect blend of ancient wisdom and cutting-edge technology, 
            tailored to your unique healing journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
           <motion.button
  key={index}
  initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{
    type: "spring",
    stiffness: 120,
    damping: 14,
    mass: 0.5,
    delay: index * 0.1
  }}
  whileHover={{ scale: 1.07 }}
  whileTap={{ scale: 0.97 }}
  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-left"
  onClick={(e) => handleServiceClick(e)}
>
  <div
    className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
  >
    <service.icon className="h-6 w-6 text-white" />
  </div>
  <h3 className="text-xl font-semibold text-gray-900 mb-3">
    {service.title}
  </h3>
  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
    {service.description}
  </p>
  <ul className="space-y-2">
    {service.features.map((feature, featureIndex) => (
      <li
        key={featureIndex}
        className="flex items-center space-x-2 text-sm"
      >
        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
        <span className="text-gray-700">{feature}</span>
      </li>
    ))}
  </ul>
</motion.button>

          ))}
        </div>

        {/* Features List */}
        <div className="mt-16">
          <motion.h3
            className="text-2xl font-bold text-center mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            Our Features
          </motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresList.map((feature, index) => (
              <motion.button
  key={index}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{
    duration: 0.6,
    delay: index * 0.1,
    ease: "easeOut"
  }}
  whileHover={{ 
    scale: 1.05,
    transition: { duration: 0.15 }, // instant reaction
  }}
  whileTap={{ scale: 0.97 }}
  className="relative p-[1px] rounded-2xl bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 shadow-lg hover:shadow-cyan-500/30 transition-shadow duration-150"
  onClick={(e) => handleServiceClick(e, feature.path)}
>
  <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 flex flex-col items-center h-full">
    <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 text-white text-3xl shadow-lg mb-4 transition-transform duration-150 group-hover:scale-110">
      {feature.icon}
    </div>
    <h4 className="font-semibold text-gray-900 text-lg mb-2">
      {feature.title}
    </h4>
    <p className="text-gray-600 text-center text-sm">
      {feature.desc}
    </p>
  </div>
</motion.button>

            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
