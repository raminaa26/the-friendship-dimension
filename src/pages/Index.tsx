import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ParticleField from "@/components/ParticleField";
import FlickerText from "@/components/FlickerText";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";
import heroImage from "@/assets/hero-forest.jpg";

const Index = () => {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden film-grain">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <ParticleField count={80} />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p
            className="text-sm tracking-[0.5em] uppercase text-neon-blue mb-6 text-glow-blue font-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Friends Don't Lie
          </motion.p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8">
            <FlickerText
              text="FRIENDSHIP"
              className="text-primary text-glow-red block"
              delay={0.5}
            />
            <motion.span
              className="text-foreground block text-3xl md:text-5xl lg:text-6xl mt-2 tracking-[0.15em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              BEYOND WORLDS
            </motion.span>
          </h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-body italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            "When the world turns upside down, true friends stay by your side."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.6 }}
          >
            <Link
              to="/story"
              className="inline-block px-10 py-4 border-2 border-primary text-primary font-display tracking-[0.3em] text-sm uppercase transition-all duration-500 hover:bg-primary hover:text-primary-foreground hover:box-glow-red hover:shadow-[0_0_40px_hsl(0_85%_55%/0.4)]"
            >
              Enter the Story
            </Link>
          </motion.div>
        </div>

        {/* Scan line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute left-0 right-0 h-[2px] bg-primary/10"
            style={{ animation: "scan-line 8s linear infinite" }}
          />
        </div>
      </section>

      {/* Teaser Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl text-center mb-6">
              The <span className="text-primary text-glow-red">Bonds</span> That Save Us
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto mb-16 font-body">
              In the darkest corners of Hawkins, friendship became the most powerful weapon against the unknown.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Trust", desc: "Believing in each other when no one else would.", icon: "🔦" },
              { title: "Courage", desc: "Facing the monsters together, never alone.", icon: "⚡" },
              { title: "Sacrifice", desc: "Putting friends above everything — even fear.", icon: "🔥" },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.15}>
                <div className="bg-card/50 backdrop-blur border border-border/30 p-8 text-center group hover:border-primary/40 transition-all duration-500 hover:box-glow-red">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-display text-xl text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm font-body">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-24 px-6 text-center">
        <ScrollReveal>
          <p className="text-muted-foreground text-sm tracking-[0.4em] uppercase font-body mb-4">
            Are you ready?
          </p>
          <Link
            to="/about"
            className="text-neon-blue text-glow-blue font-display text-2xl tracking-[0.2em] hover:text-primary hover:text-glow-red transition-all duration-500"
          >
            Discover the Power →
          </Link>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
};

export default Index;
