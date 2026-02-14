import { motion } from "framer-motion";
import ParticleField from "@/components/ParticleField";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";

const timelineItems = [
  {
    title: "Trust",
    desc: "In the face of the impossible, they chose to believe — in each other. When the lights flickered and the walls bled, trust was the thread that held them together.",
    color: "primary",
  },
  {
    title: "Loyalty",
    desc: "They never left anyone behind. Not in the Upside Down, not in the darkness. Loyalty turned strangers into family, and family into legend.",
    color: "secondary",
  },
  {
    title: "Sacrifice",
    desc: "Some gave everything — their safety, their childhood, their peace — so that others could survive. The greatest love asks the most.",
    color: "accent",
  },
  {
    title: "Courage",
    desc: "Courage wasn't the absence of fear. It was holding hands in the dark, stepping forward when every instinct screamed to run.",
    color: "ember",
  },
];

const About = () => {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden film-grain">
        <div className="absolute inset-0 bg-gradient-to-b from-deep-void via-background to-background" />
        <ParticleField count={40} />
        <div className="relative z-10 text-center px-6">
          <motion.p
            className="text-sm tracking-[0.5em] uppercase text-neon-blue text-glow-blue font-body mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Chapter Two
          </motion.p>
          <motion.h1
            className="font-display text-5xl md:text-7xl font-bold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            The Power of{" "}
            <span className="text-primary text-glow-red animate-flicker">Friendship</span>
          </motion.h1>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-accent/50" />

            {timelineItems.map((item, i) => (
              <ScrollReveal
                key={item.title}
                delay={i * 0.1}
                direction={i % 2 === 0 ? "left" : "right"}
              >
                <div
                  className={`relative flex items-start mb-20 ${
                    i % 2 === 0
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary box-glow-red z-10" />

                  {/* Content */}
                  <div
                    className={`ml-16 md:ml-0 md:w-[45%] ${
                      i % 2 === 0 ? "md:pr-12" : "md:pl-12 md:ml-auto"
                    }`}
                  >
                    <div className="bg-card/60 backdrop-blur border border-border/30 p-8 hover:border-primary/30 transition-all duration-500">
                      <h3 className="font-display text-2xl text-primary text-glow-red mb-4">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground font-body leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Connected nodes visualization */}
      <section className="relative py-24 px-6">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl mb-6">
              Bonds That <span className="text-neon-blue text-glow-blue">Cannot</span> Be Broken
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-12">
              Like Christmas lights spelling out messages in the dark, friendship communicates across dimensions — unseen but always felt.
            </p>

            {/* Glowing nodes */}
            <div className="relative h-48 flex items-center justify-center">
              {["Mike", "Eleven", "Dustin", "Lucas", "Will"].map((name, i) => {
                const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
                const x = Math.cos(angle) * 90;
                const y = Math.sin(angle) * 70;
                return (
                  <motion.div
                    key={name}
                    className="absolute flex flex-col items-center"
                    style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                  >
                    <div className="w-4 h-4 rounded-full bg-neon-blue box-glow-blue animate-pulse-glow" />
                    <span className="text-xs text-muted-foreground font-body mt-2">{name}</span>
                  </motion.div>
                );
              })}
              {/* Center */}
              <div className="w-6 h-6 rounded-full bg-primary box-glow-red animate-pulse-glow" />
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
};

export default About;
