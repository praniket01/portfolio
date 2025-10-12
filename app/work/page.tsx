"use client"
import React from 'react'
import { ustThemeContext } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const History = () => {

  const works = [
    { title: "Bachelor in Engineering - Electronics and Telecommunications", description: "Ramrao Adik Institute of Technology, Navi Mumbai", year: "2019 - 2023", },
    { title: "Solved 100+ DSA Questions", description: "Leetcode", year: "Sep. 2025 - present", },
    { title: "Metamove Hackathon", description: "Developed a centralized DeFi platform that user can use to stake/unstake Tokens, Create and Manage Wallets, Apply AI Strategies for Yield Optimization", year: "Mar. 2025 - Apr. 2025", },
    { title: "DataverseOS Hackathon", description: "Developed a decentralized substact platform built on the DataverseOS platform. It enables users to connect their wallets, create and manage user profiles, subscribe to profiles, and engage in gasless donations with personalized messages.", year: "Nov. 2023 - Jan. 2024", },
  ];

  const { navbarBg } = ustThemeContext();
  const HeadingtextColor = navbarBg === "bg-light-gradient" ? "text-emerald-900" : "text-cyan-200";
  const WorkTitleColor = navbarBg === "bg-light-gradient" ? "text-emerald-800" : "text-cyan-100"

  return (
    <section className="min-h-screen flex items-start justify-center px-6 py-16">
      <div className="max-w-3xl w-full ">
        <motion.h1

          className={`text-lg ${HeadingtextColor} md:text-4xl mb-10 tracking-tight`}>
          My Past Work
        </motion.h1>

        <motion.div
          className="space-y-10"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2,
              },
            },
          }}
        >
          {works.map((work, i) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
              key={i}
              variants={{
                hidden: { opacity: 0, y: 60 },
                visible: { opacity: 1, y: 0 },
              }}
              className="space-y-2">
              <h2 className={`text-xl md:text-2xl ${WorkTitleColor}`}>
                {work.title}
              </h2>
              <p className="text-lg">
                {work.description}
              </p>
              <p className=" text-sm italic">
                {work.year}
              </p>
            </motion.div>))}
        </motion.div>

      </div>
    </section>
  )
}

export default History;