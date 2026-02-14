import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ParticleField from "@/components/ParticleField";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";
import upsideDownImage from "@/assets/upside-down.jpg";

const chapters = [
  {
    number: "I",
    title: "The Meeting",
    text: "It was an ordinary night in Hawkins when the extraordinary happened. A girl with a shaved head and no name walked out of the rain, and nothing was ever the same. Friendship doesn't always begin with words — sometimes it begins with a bowl of Eggos and a hiding spot.",
    mood: "normal",
  },
  {
    number: "II",
    title: "The Fear",
    text: "The lights began to flicker. The walls cracked. Something from the other side reached through. Fear gripped them — not just of the Demogorgon, but of losing each other. In that terror, they discovered what they were willing to fight for.",
    mood: "dark",
  },
  {
    number: "III",
    title: "Standing Together",
    text: "When the adults didn't believe, when the government lied, when the world looked away — they stood together. Armed with bikes, walkie-talkies, and unbreakable trust, they faced the darkness as one. The Party doesn't leave anyone behind.",
    mood: "transition",
  },
  {
    number: "IV",
    title: "Victory Through Friendship",
    text: "The Upside Down could twist reality, create nightmares, and summon monsters. But it couldn't break their bond. In the end, it wasn't superpowers or weapons that won — it was love. It was friendship. It was the promise that they'd always find each other.",
    mood: "triumph",
  },
];

const Story = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <PageTransition>
      <div ref={containerRef}>
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden film-grain">
          <motion.div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${upsideDownImage})`, y: bgY }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
          <ParticleField count={50} />

          <div className="relative z-10 text-center px-6">
            <motion.p
              className="text-sm tracking-[0.5em] uppercase text-neon-blue text-glow-blue font-body mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Chapter Three
            </motion.p>
            <motion.h1
              className="font-display text-5xl md:text-7xl font-bold"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Together Against the{" "}
              <span className="text-primary text-glow-red animate-flicker">Darkness</span>
            </motion.h1>
          </div>
        </section>

        {/* Chapters */}
        {chapters.map((ch, i) => (
          <section
            key={ch.number}
            className={`relative py-32 px-6 overflow-hidden ${
              ch.mood === "dark"
                ? "bg-gradient-to-b from-background via-deep-void to-background"
                : ch.mood === "triumph"
                ? "bg-gradient-to-b from-background to-deep-void"
                : ""
            }`}
          >
            {ch.mood === "dark" && <ParticleField count={30} />}

            <div className="max-w-3xl mx-auto relative z-10">
              <ScrollReveal>
                <div className="flex items-center gap-4 mb-8">
                  <span className="font-display text-6xl md:text-8xl text-primary/20">
                    {ch.number}
                  </span>
                  <div>
                    <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground font-body">
                      Episode {i + 1}
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl text-foreground">
                      {ch.title}
                    </h2>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="text-muted-foreground font-body text-lg leading-relaxed pl-4 border-l-2 border-primary/30">
                  {ch.text}
                </p>
              </ScrollReveal>

              {i < chapters.length - 1 && (
                <ScrollReveal delay={0.4}>
                  <div className="mt-16 flex justify-center">
                    <div className="w-px h-24 bg-gradient-to-b from-primary/40 to-transparent" />
                  </div>
                </ScrollReveal>
              )}
            </div>
          </section>
        ))}

        {/* Closing */}
        <section className="relative py-32 px-6 text-center film-grain">
          <ParticleField count={60} />
          <ScrollReveal>
            <div className="relative z-10">
              <p className="text-primary text-glow-red font-display text-2xl md:text-4xl mb-6">
                "Friends Don't Lie."
              </p>
              <p className="text-muted-foreground font-body text-lg">
                The real Upside Down was never the dimension — it was a world without friendship.
              </p>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </PageTransition>
  );
};

export default Story;
