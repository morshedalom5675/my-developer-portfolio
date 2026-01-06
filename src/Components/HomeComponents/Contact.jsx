import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--bg-soft)] relative overflow-hidden">
      {/* Background Decorative - আপনার থিমের গ্রিড প্যাটার্ন এখানেও ব্যবহার করতে পারেন */}
      <div className="absolute inset-0 hero-pattern opacity-30 -z-10"></div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-[var(--accent)] font-bold uppercase tracking-[0.3em] text-sm mb-3">Reach Out</h2>
              <h1 className="text-4xl md:text-6xl font-black text-[var(--text-main)] leading-tight">
                Let’s build <br /> something <span className="text-[var(--accent)]">epic.</span>
              </h1>
            </div>

            <div className="space-y-6 pt-4">
              {[
                { icon: <Mail size={22} />, label: "Email", value: "morshedalom5675@gmail.com", color: "bg-orange-100" },
                { icon: <Phone size={22} />, label: "WhatsApp", value: "+880 1869616041", color: "bg-green-100" },
                { icon: <MapPin size={22} />, label: "Location", value: "Noakhali, Bangladesh", color: "bg-blue-100" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 p-4 bg-white/50 backdrop-blur-sm rounded-3xl border border-white shadow-custom hover:scale-105 transition-transform duration-300">
                  <div className={`p-4 ${item.color} text-gray-800 rounded-2xl`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest">{item.label}</p>
                    <p className="text-lg font-bold text-[var(--text-main)]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-custom border border-gray-100"
          >
            <form className="space-y-5">
              <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-[var(--bg-soft)] border-none rounded-2xl focus:ring-2 ring-orange-100 outline-none transition-all" />
              <input type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-[var(--bg-soft)] border-none rounded-2xl focus:ring-2 ring-orange-100 outline-none transition-all" />
              <textarea placeholder="Tell me about your project..." className="w-full px-6 py-4 bg-[var(--bg-soft)] border-none rounded-2xl h-32 focus:ring-2 ring-orange-100 outline-none transition-all resize-none"></textarea>
              <button className="w-full py-5 bg-[var(--accent)] hover:shadow-lg hover:shadow-orange-200 text-white rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;