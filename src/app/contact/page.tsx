"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";

// --- Helpers ---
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

export default function ContactPage() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    company: "",
    projectType: "Data Collection",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "72a84144-3792-4f9e-ae89-18d74f0631b0",
          name: formData.name,
          email: formData.email,
          company: formData.company,
          "Project Type": formData.projectType,
          message: formData.message,
          subject: "New Project Inquiry from Corpora Run"
        }),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        console.error(result);
        setSubmitted(true);
      }
    } catch (error) {
      console.error(error);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-primary py-24 md:py-32 flex-1">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            
            <FadeUp>
              <h1 className="text-[clamp(3rem,5vw,4.5rem)] font-bold tracking-tighter mb-8">
                Start a Project
              </h1>
              <p className="text-xl text-muted font-medium mb-16 max-w-md">
                Tell us about your AI data needs. We&apos;ll get back to you within 24 hours.
              </p>
              
              <div className="bg-inverse p-12 mt-auto hidden lg:block">
                <h3 className="text-2xl font-bold tracking-tight text-content-inverse mb-4">
                  Work, captured<br />as it happens.
                </h3>
                <p className="text-muted">
                  No empty promises. Just real-world execution.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              {submitted ? (
                <div className="bg-surface p-12 border border-border h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-inverse text-content-inverse rounded-full flex items-center justify-center mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Message Received</h3>
                  <p className="text-muted text-lg mb-8">We will be in touch shortly to discuss your project.</p>
                  <Button onClick={() => setSubmitted(false)} variant="secondary">Send another message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-semibold tracking-wide text-muted uppercase">Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-surface border border-border px-4 py-3 focus:outline-none focus:border-inverse transition-colors" 
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-semibold tracking-wide text-muted uppercase">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-surface border border-border px-4 py-3 focus:outline-none focus:border-inverse transition-colors" 
                      />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className="text-sm font-semibold tracking-wide text-muted uppercase">Company</label>
                    <input 
                      type="text" 
                      id="company" 
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="bg-surface border border-border px-4 py-3 focus:outline-none focus:border-inverse transition-colors" 
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="projectType" className="text-sm font-semibold tracking-wide text-muted uppercase">Project Type</label>
                    <select 
                      id="projectType" 
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="bg-surface border border-border px-4 py-3 focus:outline-none focus:border-inverse transition-colors appearance-none"
                    >
                      <option value="Data Collection">Data Collection</option>
                      <option value="Narration">Narration</option>
                      <option value="Both">Both (Collection + Narration)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-semibold tracking-wide text-muted uppercase">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-surface border border-border px-4 py-3 focus:outline-none focus:border-inverse transition-colors resize-none" 
                    />
                  </div>

                  <div className="mt-4">
                    <Button type="submit" disabled={isSubmitting} className={isSubmitting ? "opacity-70" : ""}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </div>
                </form>
              )}
            </FadeUp>
            
            <div className="bg-inverse p-8 mt-8 lg:hidden block text-center">
              <h3 className="text-2xl font-bold tracking-tight text-content-inverse mb-4">
                Work, captured<br />as it happens.
              </h3>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
