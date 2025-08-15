import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Calendar, MessageCircle, Globe, Star, ArrowRight, X, CheckCircle } from 'lucide-react';

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const Community = () => {
  const [showModalIdx, setShowModalIdx] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const events = [
    { title: 'Healing Circle Workshop', date: 'Dec 15, 2024', time: '7:00 PM EST', participants: 24, type: 'Virtual', location: 'Online', description: 'A supportive group session for healing and connection.' },
    { title: 'Mindfulness Retreat', date: 'Jan 20-22, 2025', time: '3 Days', participants: 12, type: 'In-Person', location: 'Nirvaha Center', description: 'A 3-day immersive retreat for mindfulness and growth.' },
    { title: 'Qigong Masterclass', date: 'Dec 28, 2024', time: '6:00 PM EST', participants: 18, type: 'Hybrid', location: 'Online & Hyderabad', description: 'Learn Qigong from a master instructor, in-person or online.' }
  ];

  const testimonials = [
    { name: 'Sarah Chen', role: 'Software Engineer', content: 'Nirvaha helped me find balance...', rating: 5, avatar: '👩‍💻' },
    { name: 'Michael Rodriguez', role: 'Healthcare Worker', content: 'The community support...', rating: 5, avatar: '👨‍⚕️' },
    { name: 'Priya Patel', role: 'Teacher', content: 'Combining ancient wisdom...', rating: 5, avatar: '👩‍🏫' }
  ];

  const handleConnectClick = (idx: number) => {
    setShowModalIdx(idx);
    setForm({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setShowModalIdx(null);
    setSubmitted(false);
  };

  return (
    <section
      id="community"
      className="min-h-screen bg-gradient-to-br from-[#e0f7fa] via-[#fce4ec] to-[#ede7f6] px-4 py-12"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className="max-w-7xl mx-auto bg-white/90 rounded-3xl shadow-2xl p-8 backdrop-blur-xl border border-white/40"
      >
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false }}>
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Join Our Healing <span className="bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">Community</span>
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto">
            Connect with like-minded individuals, participate in healing circles, and grow together.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-12"
        >
          {[
            { icon: Users, number: '1,000+', label: 'Active Members' },
            { icon: MessageCircle, number: '50,000+', label: 'Support Messages' },
            { icon: Calendar, number: '200+', label: 'Monthly Events' },
            { icon: Globe, number: '2+', label: 'Countries' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="p-6 text-center bg-gradient-to-br from-white to-[#f3e5f5] rounded-2xl shadow hover:shadow-xl transition-transform hover:-translate-y-1 border border-purple-100"
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-teal-600 to-purple-600 rounded-xl flex items-center justify-center">
                <stat.icon className="text-white w-6 h-6" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.number}</p>
              <p className="text-gray-700">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Events + Features */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Events */}
          <motion.div
            variants={fadeUp}
            className="bg-gradient-to-br from-teal-50 to-white p-8 rounded-2xl shadow border border-teal-100"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Calendar className="h-6 w-6 text-teal-600 mr-2" /> Upcoming Events
            </h3>
            {events.map((event, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                className="p-6 bg-white rounded-xl border border-gray-100 hover:shadow-lg transition mb-4"
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-gray-900">{event.title}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    event.type === 'Virtual' ? 'bg-blue-100 text-blue-600' :
                    event.type === 'In-Person' ? 'bg-green-100 text-green-600' :
                    'bg-purple-100 text-purple-600'
                  }`}>
                    {event.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{event.date} • {event.time}</p>
                <p className="text-sm text-gray-600">{event.location}</p>
                <p className="text-sm italic text-gray-700 mt-2">{event.description}</p>
                <button
                  onClick={() => navigate('/register-event', { state: { event } })}
                  className="mt-3 flex items-center text-teal-600 hover:text-teal-700 font-medium"
                >
                  Join Event <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </motion.div>

          {/* Features */}
          <motion.div
            variants={fadeUp}
            className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow border border-purple-100"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <MessageCircle className="h-6 w-6 text-purple-600 mr-2" /> Community Features
            </h3>
            {[
              { title: 'Healing Circles', description: 'Small group sessions...', icon: '🔄' },
              { title: 'Expert Forums', description: 'Ask questions...', icon: '💭' },
              { title: 'Wellness Challenges', description: 'Monthly challenges...', icon: '🏆' },
              { title: 'Resource Library', description: 'Guided meditations...', icon: '📚' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition mb-4 flex items-start gap-4"
              >
                <span className="text-2xl">{feature.icon}</span>
                <div>
                  <h4 className="font-semibold">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Community;
