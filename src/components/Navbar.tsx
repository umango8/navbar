"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import {
  Search,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  Shield,
  Zap,
  Blocks,
  Code2,
  Cloud,
  Users,
  ArrowRight,
  Sparkles,
  Smartphone,
  Globe,
  HelpCircle,
} from "lucide-react";

// Structure of Navigation Links
interface DropdownItem {
  title: string;
  desc: string;
  href: string;
  icon?: React.ComponentType<any>;
}

interface NavLink {
  label: string;
  href: string;
  hasMegamenu?: boolean;
  hasDropdown?: boolean;
  items?: DropdownItem[];
}

const navLinks: NavLink[] = [
  { label: "Home", href: "#" },
  {
    label: "Products",
    href: "#",
    hasMegamenu: true,
    items: [
      {
        title: "Analytics Engine",
        desc: "Get real-time insights with buttery-smooth visual dashboards.",
        href: "#analytics",
        icon: TrendingUp,
      },
      {
        title: "Secure Vault",
        desc: "Enterprise-grade encryption protecting your customer database.",
        href: "#security",
        icon: Shield,
      },
      {
        title: "Flow Automation",
        desc: "Automate high-intensity tasks with custom visual triggers.",
        href: "#automation",
        icon: Zap,
      },
      {
        title: "App Sync",
        desc: "Connect and push data with 100+ native platform plugins.",
        href: "#sync",
        icon: Blocks,
      },
    ],
  },
  {
    label: "Features",
    href: "#",
    hasDropdown: true,
    items: [
      {
        title: "Developer API",
        desc: "Build on clean, ultra-fast documentation.",
        href: "#api",
        icon: Code2,
      },
      {
        title: "Edge Hosting",
        desc: "Deploy code globally in milliseconds.",
        href: "#hosting",
        icon: Cloud,
      },
      {
        title: "Collab Hub",
        desc: "Coordinate real-time work across teams.",
        href: "#collab",
        icon: Users,
      },
    ],
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Monitor scroll progress to adjust Navbar height, opacity, and background glassmorphism
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 20) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  // Handle outside clicks to close active dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle shortcut commands (e.g. '/' or 'Cmd+K' / 'Ctrl+K' to open search)
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setIsSearchOpen(true);
      } else if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Autofocus search input when opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isSearchOpen]);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[10vh] p-4 backdrop-blur-md"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: -20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: -20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 shadow-2xl backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/90"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
                <Search className="h-5 w-5 text-zinc-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search articles, documentation, features..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-base text-zinc-800 outline-hidden placeholder:text-zinc-400 dark:text-zinc-100"
                />
                <kbd className="hidden rounded-sm border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-xs text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 sm:inline-block">
                  ESC
                </kbd>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="rounded-full p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <X className="h-4 w-4 text-zinc-500" />
                </button>
              </div>

              {/* Mock Search Results/Suggestions */}
              <div className="p-4">
                <div className="text-xs font-semibold tracking-wider text-zinc-400 uppercase mb-2">
                  Popular Categories
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Integrations", "API Reference", "Pricing", "Security Guidelines"].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="rounded-lg bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-750 px-3 py-1.5 text-sm text-zinc-600 dark:text-zinc-300 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <div className="text-xs font-semibold tracking-wider text-zinc-400 uppercase mb-2">
                  Recent Search Results
                </div>
                <div className="space-y-1">
                  {searchQuery ? (
                    <div className="p-4 text-center text-sm text-zinc-500">
                      Searching for <span className="font-semibold text-indigo-500">"{searchQuery}"</span>...
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer">
                        <div className="rounded-md bg-indigo-50 dark:bg-indigo-950/40 p-1.5">
                          <Code2 className="h-4 w-4 text-indigo-500" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-zinc-850 dark:text-zinc-200">REST API Overview</div>
                          <div className="text-xs text-zinc-400">Complete documentation on endpoints.</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer">
                        <div className="rounded-md bg-emerald-50 dark:bg-emerald-950/40 p-1.5">
                          <Shield className="h-4 w-4 text-emerald-500" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-zinc-850 dark:text-zinc-200">Compliance & Security</div>
                          <div className="text-xs text-zinc-400">Read our GDPR and SOC2 certification guidelines.</div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navbar */}
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl border-b border-zinc-200/40 dark:border-zinc-800/40 shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group focus:outline-hidden">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-md transition-all group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-purple-500/25">
                <Sparkles className="h-5 w-5 text-white" />
                <div className="absolute inset-0 rounded-xl bg-white opacity-0 transition-opacity group-hover:opacity-10" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-linear-to-r from-zinc-950 via-zinc-850 to-zinc-700 bg-clip-text text-transparent dark:from-white dark:via-zinc-200 dark:to-zinc-400">
                Nexus
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link, idx) => {
                const isHovered = hoveredIndex === idx;
                const hasSubmenu = link.hasMegamenu || link.hasDropdown;
                const isDropdownActive = activeDropdown === link.label;

                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => {
                      setHoveredIndex(idx);
                      if (hasSubmenu) {
                        setActiveDropdown(link.label);
                      } else {
                        setActiveDropdown(null);
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredIndex(null);
                    }}
                  >
                    <a
                      href={link.href}
                      className={`relative flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-full focus:outline-hidden ${
                        isDropdownActive || isHovered
                          ? "text-zinc-900 dark:text-white"
                          : "text-zinc-650 dark:text-zinc-300"
                      }`}
                    >
                      {/* Sliding Hover Pill Background */}
                      {isHovered && (
                        <motion.span
                          layoutId="desktopHoverPill"
                          className="absolute inset-0 -z-10 rounded-full bg-zinc-150/70 dark:bg-zinc-800/60"
                          transition={{ type: "spring", stiffness: 350, damping: 28 }}
                        />
                      )}
                      {link.label}
                      {hasSubmenu && (
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isDropdownActive ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </a>

                    {/* Megamenu / Dropdown Panels */}
                    <AnimatePresence>
                      {isDropdownActive && link.items && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          onMouseEnter={() => setActiveDropdown(link.label)}
                          onMouseLeave={() => setActiveDropdown(null)}
                          className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 w-screen ${
                            link.hasMegamenu ? "max-w-2xl" : "max-w-xs"
                          }`}
                        >
                          <div className="overflow-hidden rounded-2xl border border-zinc-200/65 bg-white shadow-2xl backdrop-blur-xl dark:border-zinc-800/65 dark:bg-zinc-900/95">
                            {link.hasMegamenu ? (
                              /* Megamenu Layout (Grid) */
                              <div className="grid grid-cols-2 gap-4 p-6">
                                {link.items.map((item, itemIdx) => {
                                  const IconComp = item.icon || Sparkles;
                                  return (
                                    <a
                                      key={item.title}
                                      href={item.href}
                                      className="group/item flex items-start gap-4 rounded-xl p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all duration-200"
                                    >
                                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 group-hover/item:bg-indigo-500 group-hover/item:text-white transition-all duration-250">
                                        <IconComp className="h-5 w-5" />
                                      </div>
                                      <div>
                                        <div className="text-sm font-semibold text-zinc-850 dark:text-zinc-100 flex items-center gap-1 group-hover/item:text-indigo-500 dark:group-hover/item:text-indigo-400 transition-colors">
                                          {item.title}
                                          <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 group-hover/item:translate-x-0 group-hover/item:opacity-100 transition-all duration-200" />
                                        </div>
                                        <p className="mt-1 text-xs leading-relaxed text-zinc-400 group-hover/item:text-zinc-500 dark:group-hover/item:text-zinc-300">
                                          {item.desc}
                                        </p>
                                      </div>
                                    </a>
                                  );
                                })}
                              </div>
                            ) : (
                              /* Standard Simple Dropdown Layout */
                              <div className="flex flex-col p-2 space-y-1">
                                {link.items.map((item) => {
                                  const IconComp = item.icon || Sparkles;
                                  return (
                                    <a
                                      key={item.title}
                                      href={item.href}
                                      className="group/item flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                                    >
                                      <IconComp className="h-4 w-4 text-zinc-400 group-hover/item:text-indigo-500" />
                                      <div>
                                        <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200 group-hover/item:text-indigo-500 dark:group-hover/item:text-indigo-400">
                                          {item.title}
                                        </div>
                                      </div>
                                    </a>
                                  );
                                })}
                              </div>
                            )}

                            {/* Extra CTA/Footer in Megamenu */}
                            {link.hasMegamenu && (
                              <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-6 py-4 dark:border-zinc-800/60 dark:bg-zinc-950/40">
                                <span className="text-xs text-zinc-400">Need direct support?</span>
                                <a
                                  href="#support"
                                  className="flex items-center gap-1 text-xs font-semibold text-indigo-500 hover:text-indigo-600 transition-colors"
                                >
                                  Contact Sales <ArrowRight className="h-3 w-3" />
                                </a>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Actions Panel */}
            <div className="hidden md:flex items-center gap-4">
              {/* Search button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 rounded-full border border-zinc-200/60 bg-zinc-50/50 px-3.5 py-1.5 text-xs text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:border-zinc-800/60 dark:bg-zinc-900/50 dark:hover:bg-zinc-800 transition-all duration-200 focus:outline-hidden"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search...</span>
                <span className="rounded bg-zinc-200/60 px-1 py-0.5 font-mono text-[9px] dark:bg-zinc-800">
                  ⌘K
                </span>
              </button>

              <a
                href="#signin"
                className="text-sm font-medium text-zinc-650 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors focus:outline-hidden"
              >
                Sign In
              </a>
              <a
                href="#getstarted"
                className="relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg transition-all duration-300 dark:bg-white dark:text-zinc-950 hover:scale-[1.02] focus:outline-hidden group"
              >
                {/* Glow ring effect */}
                <div className="absolute inset-0 -z-10 bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-1">
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </div>

            {/* Mobile Actions: Hamburger and Search */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="rounded-full p-2.5 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-350 dark:hover:bg-zinc-900/80 transition-colors focus:outline-hidden"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="relative z-50 rounded-full p-2.5 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-350 dark:hover:bg-zinc-900/80 transition-colors focus:outline-hidden"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 text-indigo-500 transition-colors duration-200" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-35 md:hidden bg-zinc-950/40 backdrop-blur-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {/* Drawer Container */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 280 }}
                className="absolute right-0 top-0 bottom-0 w-full max-w-[340px] bg-white dark:bg-zinc-950 p-6 flex flex-col pt-24 border-l border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                  {/* Mobile Links */}
                  <div className="flex flex-col gap-2">
                    {navLinks.map((link) => {
                      const hasSubmenu = link.hasMegamenu || link.hasDropdown;
                      const isSubmenuOpen = activeMobileSubmenu === link.label;

                      return (
                        <div key={link.label} className="border-b border-zinc-100 dark:border-zinc-900/50 py-1">
                          {hasSubmenu ? (
                            <>
                              <button
                                onClick={() =>
                                  setActiveMobileSubmenu(isSubmenuOpen ? null : link.label)
                                }
                                className="flex w-full items-center justify-between py-2 text-base font-semibold text-zinc-800 dark:text-zinc-250 focus:outline-hidden"
                              >
                                <span>{link.label}</span>
                                <ChevronDown
                                  className={`h-4.5 w-4.5 text-zinc-400 transition-transform duration-300 ${
                                    isSubmenuOpen ? "rotate-180" : ""
                                  }`}
                                />
                              </button>

                              {/* Accordion height open animation */}
                              <AnimatePresence initial={false}>
                                {isSubmenuOpen && link.items && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: "easeInOut" }}
                                    className="overflow-hidden pl-4 pr-2 pb-2 space-y-2 mt-1"
                                  >
                                    {link.items.map((item) => {
                                      const IconComp = item.icon || Sparkles;
                                      return (
                                        <a
                                          key={item.title}
                                          href={item.href}
                                          onClick={() => setIsMobileMenuOpen(false)}
                                          className="flex items-start gap-3 rounded-lg p-2 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
                                        >
                                          <div className="rounded-md bg-indigo-50 dark:bg-indigo-950/40 p-1.5 text-indigo-500 shrink-0">
                                            <IconComp className="h-4 w-4" />
                                          </div>
                                          <div>
                                            <div className="text-sm font-medium text-zinc-850 dark:text-zinc-200">
                                              {item.title}
                                            </div>
                                            <div className="text-xs text-zinc-400 mt-0.5 line-clamp-2">
                                              {item.desc}
                                            </div>
                                          </div>
                                        </a>
                                      );
                                    })}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </>
                          ) : (
                            <a
                              href={link.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block py-2 text-base font-semibold text-zinc-800 dark:text-zinc-250 hover:text-indigo-500 transition-colors"
                            >
                              {link.label}
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Extra Helpful Links */}
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Resources
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm text-zinc-650 dark:text-zinc-400">
                      <a href="#support" className="flex items-center gap-1.5 hover:text-indigo-500">
                        <HelpCircle className="h-4 w-4" /> Help Center
                      </a>
                      <a href="#global" className="flex items-center gap-1.5 hover:text-indigo-500">
                        <Globe className="h-4 w-4" /> English
                      </a>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons inside drawer */}
                <div className="pt-6 border-t border-zinc-150 dark:border-zinc-900 flex flex-col gap-3">
                  <a
                    href="#signin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex h-11 items-center justify-center rounded-xl border border-zinc-200/80 font-medium text-zinc-800 dark:border-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                  >
                    Sign In
                  </a>
                  <a
                    href="#getstarted"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex h-11 items-center justify-center rounded-xl bg-indigo-600 font-semibold text-white shadow-md hover:bg-indigo-700 transition-colors"
                  >
                    Get Started
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
