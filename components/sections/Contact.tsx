"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { personalInfo } from "@/lib/data";
import type { ContactForm } from "@/types";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    await new Promise((r) => setTimeout(r, 1000));
    console.log("Form data:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactDetails = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "from-indigo-500 to-violet-500",
    },
    {
      icon: <Phone size={18} />,
      label: "Phone",
      value: `+977 ${personalInfo.phone}`,
      href: `tel:+977${personalInfo.phone}`,
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <MapPin size={18} />,
      label: "Location",
      value: personalInfo.location,
      href: null,
      color: "from-orange-500 to-amber-500",
    },
  ];

  return (
    <SectionWrapper id="contact">
      <SectionHeading
        label="Get In Touch"
        title="Contact Me"
        subtitle="Have a project in mind or want to collaborate? Let's talk!"
      />

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left — contact info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <p className="text-[var(--muted-foreground)] leading-relaxed text-lg">
            I&apos;m currently open to new opportunities. Whether you have a job offer,
            a freelance project, or just want to say hi — my inbox is always open.
          </p>

          <div className="space-y-3">
            {contactDetails.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)]"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shrink-0`}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-[var(--muted-foreground)] font-medium">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-[var(--foreground)] font-semibold text-sm hover:text-[var(--primary)] transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-[var(--foreground)] font-semibold text-sm">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex gap-3">
            {[
              { href: personalInfo.github, icon: <GithubIcon width={20} height={20} />, label: "GitHub", color: "hover:bg-gray-700" },
              { href: personalInfo.linkedin, icon: <LinkedinIcon width={20} height={20} />, label: "LinkedIn", color: "hover:bg-blue-600" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold
                  bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]
                  ${social.color} hover:text-white hover:border-transparent transition-all duration-200`}
              >
                {social.icon}
                {social.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-64 text-center gap-4"
              >
                <CheckCircle size={48} className="text-emerald-400" />
                <h3 className="text-xl font-bold text-[var(--foreground)]">Message Sent!</h3>
                <p className="text-[var(--muted-foreground)]">
                  Thanks for reaching out. I&apos;ll get back to you soon!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                      Name
                    </label>
                    <input
                      {...register("name", { required: "Name is required" })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors text-sm"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                      Email
                    </label>
                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/, message: "Invalid email" },
                      })}
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors text-sm"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    Subject
                  </label>
                  <input
                    {...register("subject", { required: "Subject is required" })}
                    placeholder="What is this about?"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors text-sm"
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
                    Message
                  </label>
                  <textarea
                    {...register("message", {
                      required: "Message is required",
                      minLength: { value: 20, message: "Message must be at least 20 characters" },
                    })}
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:outline-none focus:border-[var(--primary)] transition-colors text-sm resize-none"
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm
                    bg-[var(--primary)] text-white hover:opacity-90 transition-opacity disabled:opacity-60
                    disabled:cursor-not-allowed glow"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
