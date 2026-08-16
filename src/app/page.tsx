"use client";

import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { MediaSlot } from "@/components/MediaSlot";
import { Button } from "@/components/Button";

// --- Helpers for Animation ---

function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CountUpNumber({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [end, duration, isInView]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// --- Page Components ---

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 5.2 Hero */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-20">
        <div className="absolute inset-0 z-0 overflow-hidden bg-inverse">
          <MediaSlot
            src="/media/hero-loop.mp4"
            alt="Hero background video"
            type="video"
            poster="/media/hero-fallback.jpg"
            className="w-full h-full opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-4xl">
            <h1 className="text-[clamp(3rem,7vw,7rem)] font-bold leading-[1.05] tracking-tighter text-content mb-8">
              Egocentric Data.<br />Collected by Humans.<br />Narrated for AI.
            </h1>
            <p className="text-xl md:text-2xl text-content-muted max-w-2xl leading-relaxed mb-12">
              We provide trained workers for real-world egocentric data collection and experienced narrators for transforming recorded first-person video into high-quality training data.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Button href="/contact">Start a Project</Button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 5.3 Brand Statement */}
      <section className="bg-inverse text-content-inverse py-20 md:py-48 flex items-center justify-center">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="block text-sm font-semibold tracking-widest text-muted uppercase mb-8">
              Real-World Data Operations
            </span>
            <h2 className="text-[clamp(3.5rem,8vw,7rem)] font-bold leading-[1.05] tracking-tighter max-w-5xl mx-auto text-content-inverse mb-8">
              Work, captured as it happens.
            </h2>
            <p className="text-2xl md:text-3xl text-muted font-medium">
              People. Places. Tasks. Recorded in real environments.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 5.4 Proof / Stats */}
      <section className="bg-primary py-20 md:py-32">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
            <FadeUp delay={0.1}>
              <div className="text-[clamp(3rem,6vw,5.5rem)] font-bold tracking-tighter tabular-nums leading-none mb-4">
                <CountUpNumber end={5000} suffix="+" />
              </div>
              <p className="text-xl font-medium mb-1">HOURS</p>
              <p className="text-muted text-lg">Egocentric data collected</p>
            </FadeUp>
            
            <FadeUp delay={0.2}>
              <div className="text-[clamp(3rem,6vw,5.5rem)] font-bold tracking-tighter tabular-nums leading-none mb-4">
                <CountUpNumber end={1000} suffix="+" />
              </div>
              <p className="text-xl font-medium mb-1">HOURS</p>
              <p className="text-muted text-lg">Egocentric video narrated</p>
            </FadeUp>
            
            <FadeUp delay={0.3}>
              <div className="text-[clamp(3rem,6vw,5.5rem)] font-bold tracking-tighter tabular-nums leading-none mb-4">
                REAL
              </div>
              <p className="text-xl font-medium mb-1">REAL-WORLD WORK</p>
              <p className="text-muted text-lg">Collected and processed for AI</p>
            </FadeUp>
            
            <FadeUp delay={0.4}>
              <div className="text-[clamp(3rem,6vw,5.5rem)] font-bold tracking-tighter tabular-nums leading-none mb-4">
                SCALE
              </div>
              <p className="text-xl font-medium mb-1">SCALABLE WORKFORCE</p>
              <p className="text-muted text-lg">Ready for immediate deployment</p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Process / Operation (Replaces Services & How It Works) */}
      <section className="bg-surface py-20 md:py-40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-16 md:mb-20 max-w-4xl">
            <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-tight mb-6 md:mb-8 leading-[1.1]">
              We work with you from task to dataset.
            </h2>
            <p className="text-xl md:text-2xl text-muted leading-relaxed">
              From recruiting and training people to recording real-world activity and narrating the footage, we manage the human operation behind the data.
            </p>
          </FadeUp>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 md:gap-x-16 gap-y-12 md:gap-y-16">
            {[
              { num: "01", title: "Put people on the task", desc: "Real workers performing real-world activities." },
              { num: "02", title: "Capture the work", desc: "First-person video recorded around the exact requirements." },
              { num: "03", title: "Review what was captured", desc: "Quality checks before anything reaches the dataset." },
              { num: "04", title: "Turn footage into data", desc: "Narration, annotation, structuring and delivery." }
            ].map((step, idx) => (
              <FadeUp key={step.title} delay={idx * 0.1} className="border-t border-border pt-8">
                <span className="text-muted font-mono mb-6 block text-sm">― {step.num}</span>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">{step.title}</h3>
                <p className="text-lg text-muted">{step.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-inverse text-content-inverse py-24 md:py-40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            <FadeUp>
              <div className="border-t border-border/20 pt-8">
                <span className="text-muted font-mono mb-6 block text-sm">― 01</span>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Egocentric Data Collection</h3>
                <p className="text-xl text-muted leading-relaxed mb-10">
                  Deploy workers to capture real-world first-person video according to your project&apos;s requirements.
                </p>
                <ul className="space-y-4">
                  {[
                    "Trained data collectors",
                    "Task-specific workflows",
                    "Real-world environments",
                    "Scalable workforce",
                    "Quality-controlled collection",
                    "Flexible project capacity"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-content-inverse">
                      <div className="w-1.5 h-1.5 bg-muted rounded-full flex-shrink-0" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="border-t border-border/20 pt-8">
                <span className="text-muted font-mono mb-6 block text-sm">― 02</span>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Egocentric Video Narration</h3>
                <p className="text-xl text-muted leading-relaxed mb-10">
                  Already have the footage? Send us your recorded egocentric videos. Our narrators can describe the actions, environment, objects and events according to your annotation/narration requirements.
                </p>
                <ul className="space-y-4">
                  {[
                    "Human narration",
                    "Timestamped narration",
                    "Action descriptions",
                    "Object/context descriptions",
                    "Task-specific guidelines",
                    "Quality review"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-content-inverse">
                      <div className="w-1.5 h-1.5 bg-muted rounded-full flex-shrink-0" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 5.8 Positioning Split */}
      <section className="bg-surface py-20 md:py-32 border-t border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24">
            <FadeUp>
              <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.05] tracking-tight">
                You have the AI problem.
              </h2>
            </FadeUp>
            
            <div className="flex flex-col justify-center">
              <FadeUp delay={0.1}>
                <h3 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] mb-8">
                  We handle the human operation.
                </h3>
                <p className="text-lg md:text-2xl text-muted leading-relaxed mb-12">
                  Workers. Training. Capture. Review. Narration. Delivery.
                </p>
                <div className="pt-8 border-t border-border">
                  <p className="text-lg font-semibold tracking-widest text-muted uppercase">
                    One operation. End to end.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* Built For Strip */}
      <section className="bg-surface py-16 md:py-32 overflow-hidden border-y border-border">
        <FadeUp>
          <div className="flex flex-wrap justify-center gap-x-8 md:gap-x-12 gap-y-6 md:gap-y-8 text-lg md:text-4xl font-medium tracking-tight text-muted text-center px-4 max-w-[1280px] mx-auto">
            <span>AI Companies</span> <span className="hidden md:inline">·</span>
            <span>Robotics</span> <span className="hidden md:inline">·</span>
            <span>Computer Vision</span> <span className="hidden md:inline">·</span>
            <span>Foundation Models</span> <span className="hidden md:inline">·</span>
            <span>Research Labs</span>
          </div>
        </FadeUp>
      </section>

      {/* Final CTA */}
      <section className="bg-inverse text-content-inverse py-20 md:py-48 flex items-center justify-center text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <FadeUp>
            <h2 className="text-[clamp(3rem,6vw,5rem)] font-bold leading-[1.05] tracking-tighter text-content-inverse mb-6 md:mb-8">
              Tell us what needs to be captured.
            </h2>
            <p className="text-xl md:text-3xl text-muted font-medium mb-12">
              We&apos;ll figure out how to get it done.
            </p>
            <Button href="/contact">Start a Project →</Button>
          </FadeUp>
        </div>
      </section>

    </div>
  );
}
