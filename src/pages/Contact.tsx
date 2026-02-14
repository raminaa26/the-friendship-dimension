import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ParticleField from "@/components/ParticleField";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden film-grain">
        <div className="absolute inset-0 bg-gradient-to-b from-deep-void via-background to-background" />
        <ParticleField count={30} />
        <div className="relative z-10 text-center px-6">
          <motion.p
            className="text-sm tracking-[0.5em] uppercase text-neon-blue text-glow-blue font-body mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Chapter Four
          </motion.p>
          <motion.h1
            className="font-display text-5xl md:text-7xl font-bold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Signal Your{" "}
            <span className="text-primary text-glow-red animate-flicker">Friends</span>
          </motion.h1>
        </div>
      </section>

      {/* Contact Form */}
      <section className="relative py-24 px-6">
        <div className="max-w-xl mx-auto">
          <ScrollReveal>
            <p className="text-center text-muted-foreground font-body text-lg mb-12">
              Grab your walkie-talkie. Send a message through the void. We're listening on all channels.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body block mb-2">
                  📡 Your Codename
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-card/50 border border-border/50 px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary focus:box-glow-red transition-all duration-300 placeholder:text-muted-foreground/40"
                  placeholder="Dustin Henderson"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body block mb-2">
                  📻 Frequency (Email)
                </label>
                <input
                  type="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-card/50 border border-border/50 px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary focus:box-glow-red transition-all duration-300 placeholder:text-muted-foreground/40"
                  placeholder="dustin@hawkins.lab"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body block mb-2">
                  💡 Your Message
                </label>
                <textarea
                  required
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-card/50 border border-border/50 px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary focus:box-glow-red transition-all duration-300 resize-none placeholder:text-muted-foreground/40"
                  placeholder="Do you copy? Over..."
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="w-full py-4 border-2 border-primary text-primary font-display tracking-[0.3em] text-sm uppercase transition-all duration-500 hover:bg-primary hover:text-primary-foreground hover:box-glow-red"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send the Signal
              </motion.button>
            </form>
          </ScrollReveal>

          {/* Success Animation */}
          <AnimatePresence>
            {sent && (
              <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="inline-block px-8 py-4 bg-card border border-primary/30 box-glow-red">
                  <p className="text-primary font-display text-lg text-glow-red animate-flicker">
                    ✦ Signal Received ✦
                  </p>
                  <p className="text-muted-foreground text-sm font-body mt-2">
                    Your message echoes through the void...
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Closing */}
          <ScrollReveal delay={0.4}>
            <div className="mt-24 text-center">
              <p className="text-muted-foreground font-body text-sm italic">
                "Every story begins with a friend."
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
