"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Zap,
  TrendingUp,
  Shield,
  Layers,
  ChevronRight,
  LineChart,
  Target,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-50 font-sans text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50 overflow-hidden">
      {/* Dynamic Background Mesh Gradients */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-full max-w-7xl -translate-x-1/2 overflow-hidden opacity-30 dark:opacity-20">
        <div className="absolute -top-40 left-1/4 h-[400px] w-[400px] rounded-full bg-indigo-400 blur-3xl" />
        <div className="absolute -top-20 right-1/4 h-[350px] w-[350px] rounded-full bg-purple-400 blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Navbar Container */}
      <Navbar />

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mt-12 sm:mt-16 md:mt-20 lg:mt-24">
          
          {/* Badge Alert */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/50 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-400"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Presenting Nexus 2.0</span>
            <ChevronRight className="h-3 w-3" />
          </motion.div>

          {/* Main Hero Header */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl leading-none bg-linear-to-b from-zinc-950 via-zinc-800 to-zinc-700 bg-clip-text text-transparent dark:from-white dark:via-zinc-200 dark:to-zinc-400"
          >
            Build ultra-fast websites with{" "}
            <span className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              perfectly responsive
            </span>{" "}
            design.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-2xl text-base text-zinc-550 dark:text-zinc-400 sm:text-lg md:text-xl leading-relaxed"
          >
            Explore our custom-built Next.js, Framer Motion, and Tailwind CSS navbar template.
            Scroll down to watch it transform beautifully and test the mobile layout on any device width!
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
          >
            <a
              href="#demo"
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-8 text-sm font-semibold text-white shadow-md hover:bg-zinc-850 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 transition-all group"
            >
              Interactive Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-8 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-all"
            >
              Get Template Source
            </a>
          </motion.div>
        </div>

        {/* Mock App/Dashboard Preview Section to demonstrate Navbar integration */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-20 rounded-2xl border border-zinc-200/80 bg-white/70 p-4 shadow-2xl backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/60 sm:p-6 lg:p-8"
        >
          {/* Mock Window Bar */}
          <div className="flex items-center justify-between border-b border-zinc-150 pb-4 dark:border-zinc-800">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-450" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <div className="rounded-lg bg-zinc-100 px-10 py-1 text-xs text-zinc-400 dark:bg-zinc-800/80">
              demo.nexus-engine.io
            </div>
            <div className="w-12" />
          </div>

          {/* Inner Grid */}
          <div className="grid gap-6 pt-6 lg:grid-cols-3">
            {/* Stat Cards */}
            <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-5 dark:border-zinc-800/55 dark:bg-zinc-950/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Active Visitors
                </span>
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold">14,295</span>
                <span className="text-xs font-medium text-emerald-500">+12% vs last hour</span>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
                <TrendingUp className="h-3.5 w-3.5 text-indigo-500" />
                <span>Steady traffic spike from social campaign</span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-5 dark:border-zinc-800/55 dark:bg-zinc-950/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  System Load
                </span>
                <Zap className="h-4 w-4 text-amber-500 animate-pulse" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold">28.4%</span>
                <span className="text-xs font-medium text-indigo-500">Optimized</span>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
                <Layers className="h-3.5 w-3.5 text-indigo-500" />
                <span>Edge nodes responsive across 42 regions</span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-5 dark:border-zinc-800/55 dark:bg-zinc-950/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Vault Security Status
                </span>
                <Shield className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold">Active Shield</span>
                <span className="text-xs font-medium text-emerald-500">SOC2 Verified</span>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
                <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                <span>Zero threats detected today</span>
              </div>
            </div>
          </div>

          {/* Large Graph Section */}
          <div className="mt-6 rounded-xl border border-zinc-100 bg-zinc-50/40 p-5 dark:border-zinc-800/55 dark:bg-zinc-950/30">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <h3 className="text-sm font-semibold">Real-Time Data Pipeline</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Visualizing micro-interactions and scroll events.</p>
              </div>
              <button className="flex items-center gap-1 rounded-lg border border-zinc-200/80 bg-white px-3 py-1.5 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 transition-colors">
                Export Reports <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center py-20 text-center text-zinc-400">
              <LineChart className="h-10 w-10 text-indigo-500/80 animate-bounce mb-3" />
              <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Live Simulation Stream Running</div>
              <p className="text-xs text-zinc-400 max-w-sm mt-1">
                Toggle your screen resolution to mobile or tablet sizes to test how the navbar automatically handles layout collapsing and fits perfectly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Feature Highlights Section */}
        <section id="demo" className="mt-32 border-t border-zinc-200/50 pt-20 dark:border-zinc-800/50">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight">Designed for Perfect Fit & Performance</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-base sm:text-lg">
              Engineered with advanced motion layout components ensuring buttery-smooth transitions and zero layout shifts.
            </p>
          </div>

          <div className="grid gap-8 mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {/* Features */}
            {[
              {
                title: "100% Fluid Responsiveness",
                desc: "Breakpoints are perfectly placed so no navigation items or actions clip or wrap awkwardly. Fits beautiful screens, tablets, and phones.",
                icon: Rocket,
              },
              {
                title: "Hardware Accelerated Animations",
                desc: "Powered by Framer Motion's layout engines to execute smooth 60fps animations that feel natural and enhance UX without bloating bundle size.",
                icon: Target,
              },
              {
                title: "Command Palette Search",
                desc: "Fully active client-side modal search drawer triggered via keyboard shortcuts, giving users direct access and navigation control.",
                icon: Sparkles,
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-200/70 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-850 dark:text-zinc-150">{feature.title}</h3>
                  <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 border-t border-zinc-200/50 pt-8 text-center text-xs text-zinc-400 dark:border-zinc-800/50">
          <p>© {new Date().getFullYear()} Nexus Inc. Built with love using Next.js and Framer Motion.</p>
        </footer>
      </main>
    </div>
  );
}
