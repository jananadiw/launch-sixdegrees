"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import {
  UserIcon,
  TagIcon,
  SparklesIcon,
  ArrowRightIcon,
  PlayIcon,
} from "./icons";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        scrolled ? "bg-cream/80 backdrop-blur-lg shadow-sm" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <motion.span
          className="font-serif font-bold text-2xl italic tracking-tight"
          whileHover={{ scale: 1.02 }}
        >
          Six Degrees
        </motion.span>
        <div className="flex items-center gap-8">
          <a
            href="#demo"
            className="text-sm text-warm-gray hover:text-charcoal animated-underline transition-colors hidden md:block"
          >
            Demo
          </a>
          <a
            href="#features"
            className="text-sm text-warm-gray hover:text-charcoal animated-underline transition-colors hidden md:block"
          >
            Features
          </a>
          {/* <motion.a
            href="https://poc-six-degrees.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm bg-charcoal text-white px-5 py-2.5 rounded-full magnetic-btn overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Try App
          </motion.a> */}
        </div>
      </div>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 pb-12 relative overflow-hidden">
      <div className="grain absolute inset-0" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <motion.h1
          variants={fadeUp}
          className="font-serif font-bold text-5xl sm:text-6xl md:text-6xl lg:text-7xl leading-[1.1] mb-8"
        >
          <span className="italic">Everyone You Need to Meet </span>
          <br />
          <span className="gradient-text italic">Is Already in the Room</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-lg sm:text-xl md:text-2xl text-warm-gray leading-relaxed max-w-2xl mx-auto mb-12"
        >
          AI-powered networking that helps you find the{" "}
          <span className="text-charcoal font-medium">
            right people at every event.
          </span>{" "}
          Smart introductions, meaningful conversations, lasting connections.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div className="group inline-flex items-center gap-3 bg-charcoal text-white px-8 py-4 rounded-full text-sm font-semibold overflow-hidden">
            Coming Soon
            <motion.span
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
            >
              <ArrowRightIcon className="w-4 h-4" />
            </motion.span>
          </motion.div>
          <motion.a
            href="#demo"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold border-2 border-charcoal/10 hover:border-coral/30 hover:bg-coral/5 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <PlayIcon className="w-4 h-4 text-coral" />
            Watch Demo
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function DemoVideo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
  const [isInView, setIsInView] = useState(false);

  return (
    <section id="demo" className="py-24 md:py-40 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mb-16 md:mb-20"
        >
          <motion.span
            variants={fadeUp}
            className="text-coral text-sm font-semibold uppercase tracking-[0.2em] block mb-4"
          >
            Demo
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 max-w-2xl"
          >
            <span className="italic">See it</span>{" "}
            <span className="italic text-warm-gray">in action</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-warm-gray text-lg md:text-xl max-w-lg"
          >
            Watch how Six Degrees transforms event networking into meaningful
            connections
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          style={{ y, scale }}
          className="relative"
          onViewportEnter={() => setIsInView(true)}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="video-glow rounded-2xl md:rounded-3xl overflow-hidden bg-charcoal"
          >
            {isInView && (
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full aspect-video object-cover"
                poster=""
              >
                <source src="/demo.mp4" type="video/mp4" />
              </video>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: {
    icon: React.ReactNode;
    title: string;
    description: string;
    color: string;
  };
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty("--mouse-x", `${x}%`);
    cardRef.current.style.setProperty("--mouse-y", `${y}%`);
  }, []);

  return (
    <motion.div
      ref={cardRef}
      variants={fadeUp}
      onMouseMove={handleMouseMove}
      className="feature-card group p-8 md:p-10 rounded-2xl md:rounded-3xl bg-white border border-charcoal/5"
    >
      <motion.div
        className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-6 md:mb-8 ${feature.color}`}
        whileHover={{ rotate: [0, -10, 10, 0] }}
        transition={{ duration: 0.5 }}
      >
        {feature.icon}
      </motion.div>
      <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 tracking-tight">
        {feature.title}
      </h3>
      <p className="text-warm-gray leading-relaxed text-base md:text-lg">
        {feature.description}
      </p>
    </motion.div>
  );
}

function Features() {
  const features = [
    {
      icon: <SparklesIcon className="w-7 h-7 text-coral" />,
      title: "AI-Powered Matching",
      description:
        "Our AI analyzes interests, goals, and backgrounds to suggest the most meaningful connections at your event.",
      color: "bg-coral/10",
    },
    {
      icon: <TagIcon className="w-7 h-7 text-peach" />,
      title: "Smart Name Tags",
      description:
        "Generate beautiful, personalized name tags with conversation starters that help break the ice.",
      color: "bg-peach/10",
    },
    {
      icon: <UserIcon className="w-7 h-7 text-sage" />,
      title: "Attendee Profiles",
      description:
        "Attendees share what they're looking for, and AI does the matchmaking magic.",
      color: "bg-sage/10",
    },
  ];

  return (
    <section id="features" className="py-24 md:py-40 px-6 bg-white relative">
      <div className="grain absolute inset-0" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mb-16 md:mb-20"
        >
          <motion.span
            variants={fadeUp}
            className="text-peach text-sm font-semibold uppercase tracking-[0.2em] block mb-4"
          >
            Features
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 max-w-2xl"
          >
            <span className="italic">Two ways to</span>{" "}
            <span className="italic text-warm-gray">connect</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-warm-gray text-lg md:text-xl max-w-lg"
          >
            Whether you&apos;re hosting or attending, Six Degrees makes
            networking effortless
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Modes() {
  return (
    <section className="py-24 md:py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mb-16 md:mb-20 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-sage text-sm font-semibold uppercase tracking-[0.2em] block mb-4"
          >
            Get Started
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6"
          >
            <span className="italic">Choose your</span>{" "}
            <span className="italic text-warm-gray">experience</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >
          <motion.div
            variants={fadeUp}
            className="mode-card relative p-8 md:p-12 rounded-2xl md:rounded-3xl overflow-hidden border border-sage/10"
            style={{ "--card-color": "#9DB4A0" } as React.CSSProperties}
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-sage/10 via-sage/5 to-transparent rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-sage/5 rounded-tr-full" />

            <motion.div
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-sage/10 flex items-center justify-center mb-6 md:mb-8 relative z-10"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <UserIcon className="w-8 h-8 md:w-10 md:h-10 text-sage" />
            </motion.div>

            <h3 className="font-serif font-bold text-3xl md:text-4xl mb-4 relative z-10">
              <span className="italic">For Attendees</span>
            </h3>
            <p className="text-warm-gray leading-relaxed mb-8 text-base md:text-lg relative z-10">
              Share your interests and goals. Get personalized recommendations
              for who to meet. No more awkward small talk—start conversations
              that matter.
            </p>
            <span className="inline-flex items-center gap-3 text-sage font-semibold relative z-10">
              Coming Soon
            </span>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mode-card relative p-8 md:p-12 rounded-2xl md:rounded-3xl overflow-hidden border border-peach/10"
            style={{ "--card-color": "#FFAD8F" } as React.CSSProperties}
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-peach/10 via-peach/5 to-transparent rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-peach/5 rounded-tr-full" />

            <motion.div
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-peach/10 flex items-center justify-center mb-6 md:mb-8 relative z-10"
              whileHover={{ scale: 1.1, rotate: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <TagIcon className="w-8 h-8 md:w-10 md:h-10 text-peach" />
            </motion.div>

            <h3 className="font-serif font-bold text-3xl md:text-4xl mb-4 relative z-10">
              <span className="italic">For Hosts</span>
            </h3>
            <p className="text-warm-gray leading-relaxed mb-8 text-base md:text-lg relative z-10">
              Upload your guest list and let AI generate smart name tags with
              personalized icebreakers. Make your event memorable from the first
              hello.
            </p>
            <span className="inline-flex items-center gap-3 text-peach font-semibold relative z-10">
              Coming Soon
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 md:py-40 px-6 relative overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="blob bg-peach/20 w-[600px] h-[600px] -top-64 -right-64"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="blob bg-coral/20 w-[500px] h-[500px] -bottom-48 -left-48"
          style={{ animationDelay: "-10s" }}
        />
      </div>
      <div className="grain absolute inset-0" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <motion.h2
          variants={fadeUp}
          className="font-serif font-bold text-4xl md:text-5xl lg:text-7xl mb-8 leading-tight"
        >
          <span className="italic">Ready to transform</span>
          <br />
          <span className="gradient-text italic">your next event?</span>
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="text-warm-gray text-lg md:text-xl mb-12 max-w-xl mx-auto"
        >
          Join the beta and see what meaningful networking looks like.
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div className="inline-flex items-center gap-3 bg-charcoal text-white px-10 py-5 rounded-full font-semibold overflow-hidden">
            Coming Soon
            <motion.span
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
            >
              <ArrowRightIcon className="w-5 h-5" />
            </motion.span>
          </motion.div>
          <motion.a
            href="#features"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold border-2 border-charcoal/10 hover:border-charcoal/30 hover:bg-charcoal/5 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 md:py-16 px-6 border-t border-charcoal/5 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.span
          className="font-serif text-2xl italic tracking-tight"
          whileHover={{ scale: 1.02 }}
        >
          Six Degrees
        </motion.span>
        <p className="text-muted text-sm text-center md:text-left">
          Powered by AI • Built for meaningful connections
        </p>
        <p className="text-muted text-sm">© 2026 Six Degrees</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <DemoVideo />
      <Features />
      <Modes />
      <CTA />
      <Footer />
    </main>
  );
}
