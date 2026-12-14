
"use client";

import React from "react";
import { ustThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  Linkedin,
  Github,
  Twitter,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  const { navbarBg } = ustThemeContext();

  const isLight = navbarBg === "bg-light-gradient";

  const textColor = isLight ? "text-gray-900" : "text-cyan-100";
  const headingColor = isLight ? "text-emerald-900" : "text-cyan-200";
  const cardBg = isLight
    ? "bg-white/50 border-emerald-800/20"
    : "bg-slate-900/40 border-cyan-300/20";

  const contacts = [
    {
      title: "Phone",
      value: "Call me",
      icon: Phone,
      link: "tel:+919892254361",
    },
    {
      title: "Email",
      value: "praniketbodke01@gmail.com",
      icon: Mail,
      link: "mailto:praniketbodke01@gmail.com",
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      icon: Linkedin,
      link: "https://www.linkedin.com/in/praniket-bodke-5705141b9/",
    },
    {
      title: "GitHub",
      value: "Explore my repositories",
      icon: Github,
      link: "https://github.com/praniket01",
    },
    {
      title: "X (Twitter)",
      value: "Follow me",
      icon: Twitter,
      link: "https://x.com/PraniketBodke1",
    },
  ];

  return (
    <section className="min-h-screen pt-20 px-6 sm:px-10 lg:px-16 transition-colors duration-500">
      <div className="max-w-4xl mx-auto space-y-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className={`text-3xl md:text-5xl tracking-tight ${headingColor}`}>
            Get In Touch ✨
          </h1>

          <p className={`mt-5 text-base md:text-lg max-w-2xl ${textColor}`}>
            Have an interesting idea, a project in mind, or just want to
            connect? Feel free to reach out. I'm always open to meaningful
            conversations and new opportunities.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.title}
                href={contact.link}
                target={
                  contact.title === "Email" || contact.title === "Phone"
                    ? undefined
                    : "_blank"
                }
                rel="noopener noreferrer"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className={`group flex items-center justify-between p-5 rounded-xl border ${cardBg} backdrop-blur-sm transition-all duration-300 hover:shadow-lg`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${
                    isLight ? "bg-emerald-100" : "bg-cyan-950/60"
                  }`}>
                    <Icon
                      className={`w-6 h-6 ${
                        isLight ? "text-emerald-800" : "text-cyan-300"
                      }`}
                    />
                  </div>

                  <div>
                    <h2 className={`text-lg font-semibold ${textColor}`}>
                      {contact.title}
                    </h2>
                    <p className={`text-sm opacity-75 ${textColor}`}>
                      {contact.value}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                    isLight ? "text-emerald-800" : "text-cyan-300"
                  }`}
                />
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="pt-8"
        >
          <p className={`text-sm md:text-base italic ${textColor}`}>
            "Always happy to connect, collaborate, and build something meaningful."
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
